#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
ENV_FILE="${ENV_FILE:-.env.prod}"

cd "$PROJECT_ROOT"

docker compose --env-file "$ENV_FILE" -f docker-compose.yml -f docker-compose.prod.yml run --rm certbot \
  renew --webroot -w /var/www/certbot --quiet

docker compose --env-file "$ENV_FILE" -f docker-compose.yml -f docker-compose.prod.yml exec -T nginx \
  nginx -s reload