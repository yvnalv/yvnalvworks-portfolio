#!/bin/sh
set -e

# Apply any pending Payload/Postgres migrations before serving.
# Idempotent: a no-op when the database is already up to date.
# --force-accept-warning keeps this non-interactive; without it Payload can stop
# to ask for confirmation and hang the container forever.
echo "[entrypoint] Running Payload migrations..."
node_modules/.bin/payload migrate --force-accept-warning

echo "[entrypoint] Starting Next.js..."
exec npm run start
