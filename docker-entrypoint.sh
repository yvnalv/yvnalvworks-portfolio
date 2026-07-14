#!/bin/sh
set -e

# Apply any pending Payload/Postgres migrations before serving.
# Idempotent: a no-op when the database is already up to date.
echo "[entrypoint] Running Payload migrations..."
node_modules/.bin/payload migrate

echo "[entrypoint] Starting Next.js..."
exec npm run start
