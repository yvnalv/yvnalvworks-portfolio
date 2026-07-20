#!/usr/bin/env bash
#
# Deploy the portfolio on the droplet: pull the freshly built image, recreate
# the app container, reload nginx, then health-check the public site.
#
# Installed on the droplet (e.g. /root/deploy-portfolio.sh) and invoked by CI
# through an SSH key restricted to this single command — see docs/DEPLOYMENT.md.
#
# Only the `app` service is touched; n8n / accountrack / postgres are untouched.
set -euo pipefail

APP_DIR="${APP_DIR:-/root/app}"
SITE_URL="${SITE_URL:-https://www.yvnalvworks.com}"
NGINX_CONTAINER="${NGINX_CONTAINER:-yvnalvworks-nginx}"

cd "$APP_DIR"

echo "[deploy] pulling image…"
docker compose pull app

echo "[deploy] recreating app container…"
docker compose up -d app

# nginx resolves `proxy_pass http://app:3000` once and caches the IP; a
# recreated container gets a new one, so without this reload you get 502s.
echo "[deploy] reloading nginx…"
docker exec "$NGINX_CONTAINER" nginx -s reload

echo "[deploy] health check on $SITE_URL …"
code=""
for _ in $(seq 1 40); do
  code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "$SITE_URL/" || true)"
  if [ "$code" = "200" ]; then
    echo "[deploy] OK — site returned 200"
    # Keep disk usage down on the small droplet.
    docker image prune -f >/dev/null 2>&1 || true
    exit 0
  fi
  sleep 3
done

echo "[deploy] FAILED — site did not return 200 (last: ${code:-none})" >&2
docker compose logs --tail 40 app >&2 || true
exit 1
