#!/usr/bin/env bash
#
# Dump the Postgres database to a gzipped file and rotate old backups.
# Intended to run from cron on the droplet (see docs/DATABASE.md).
#
#   ENV_FILE=.env.prod ./scripts/backup-postgres.sh
#
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
ENV_FILE="${ENV_FILE:-.env.prod}"
BACKUP_DIR="${BACKUP_DIR:-$PROJECT_ROOT/backups}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"

cd "$PROJECT_ROOT"

# Load DB credentials from the env file (POSTGRES_USER / POSTGRES_DB).
# shellcheck disable=SC1090
set -a; . "$ENV_FILE"; set +a
DB_USER="${POSTGRES_USER:-yvnalvworks}"
DB_NAME="${POSTGRES_DB:-yvnalvworks}"

mkdir -p "$BACKUP_DIR"
STAMP="$(date +%Y%m%d_%H%M%S)"
OUT="$BACKUP_DIR/${DB_NAME}_${STAMP}.sql.gz"

echo "[backup] dumping $DB_NAME -> $OUT"
docker compose --env-file "$ENV_FILE" -f docker-compose.yml -f docker-compose.prod.yml \
  exec -T postgres pg_dump -U "$DB_USER" "$DB_NAME" | gzip > "$OUT"

# Fail loudly if the dump is empty/tiny (pg_dump failed inside the pipe).
if [ "$(stat -c%s "$OUT" 2>/dev/null || stat -f%z "$OUT")" -lt 1000 ]; then
  echo "[backup] ERROR: backup file is suspiciously small, removing" >&2
  rm -f "$OUT"
  exit 1
fi

echo "[backup] pruning backups older than ${RETENTION_DAYS} days"
find "$BACKUP_DIR" -name "${DB_NAME}_*.sql.gz" -type f -mtime "+${RETENTION_DAYS}" -delete

echo "[backup] done: $(du -h "$OUT" | cut -f1) $OUT"
