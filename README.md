This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Run with Docker + nginx (Local)

This project includes:

- `Dockerfile` for the Next.js + Payload CMS app
- `docker-compose.yml` for **app + postgres + nginx**
- `nginx/default.conf` as reverse proxy config

### Prerequisites

- Docker Desktop installed and running

### Start (full stack)

```bash
docker compose up -d --build
```

This builds the app image and starts three containers: `postgres` (database),
`app` (Next.js + Payload), and `nginx` (reverse proxy).

Open:

- Site: `http://localhost:8080`
- Admin (Payload CMS): `http://localhost:8080/admin` — create the first admin
  user on first visit.

By default nginx maps to host port `8080` to avoid conflicts on local machines
(set `NGINX_PORT` to change it). Postgres publishes on host `5432` by default;
if that port is taken, start with a different one, e.g. `POSTGRES_PORT=5433`.

**Database schema:** the `app` container runs Payload migrations on startup
(`docker-entrypoint.sh` → `payload migrate`) before serving, so the schema is
created/updated automatically on first boot. This is the same mechanism used in
production (see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)).

**Credentials:** for local testing the compose file uses default Postgres
credentials and a placeholder `PAYLOAD_SECRET`. Override via a `.env` file or
shell env for anything shared.

### Logs

```bash
docker compose logs -f
```

### Stop

```bash
docker compose down
```

### Rebuild after code changes

```bash
docker compose up -d --build
```

## Deploy to DigitalOcean Droplet (Docker + Nginx + Let's Encrypt)

This repository now includes production-specific files:

- `docker-compose.prod.yml`
- `nginx/prod-http.conf`
- `nginx/prod-https.conf`
- `.env.prod.example`
- `scripts/renew-letsencrypt.sh`

### 1) Create droplet + install base packages

Create an Ubuntu droplet (22.04/24.04), add your SSH key, then connect:

```bash
ssh root@YOUR_DROPLET_IP
```

Update packages and install tools:

```bash
apt update && apt upgrade -y
apt install -y ca-certificates curl gnupg lsb-release git ufw
```

### 2) Install Docker Engine + Compose plugin

```bash
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
chmod a+r /etc/apt/keyrings/docker.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null
apt update
apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
docker --version
docker compose version
```

### 3) Configure firewall

```bash
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
```

### 4) Clone repository and configure production env

```bash
git clone YOUR_REPO_URL app
cd app
cp .env.prod.example .env.prod
```

Edit `.env.prod` and set real values:

- `LETSENCRYPT_EMAIL`
- `PRIMARY_DOMAIN`
- `SECONDARY_DOMAIN`
- keep `NGINX_CONF=prod-http.conf` for first bootstrapping

### 5) Point DNS records before requesting certificate

Set domain DNS records:

- `PRIMARY_DOMAIN` -> droplet public IP
- `SECONDARY_DOMAIN` -> droplet public IP, or `CNAME` to `PRIMARY_DOMAIN`

Wait until DNS resolves to your droplet.

### 6) Start app + nginx in HTTP mode

For first deployment:

```bash
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml up -d --build app nginx
```

For normal updates (faster, no image rebuild):

```bash
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml up -d app nginx
```

### 7) Issue initial Let's Encrypt certificate (webroot)

```bash
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml run --rm certbot \
	certonly --webroot -w /var/www/certbot \
	--email "$LETSENCRYPT_EMAIL" --agree-tos --no-eff-email \
	--cert-name portfolio \
	-d "$PRIMARY_DOMAIN" -d "$SECONDARY_DOMAIN"
```

### 8) Switch nginx to HTTPS config

Update `.env.prod`:

```bash
NGINX_CONF=prod-https.conf
```

Important: if you previously used `set -a; . ./.env.prod; set +a`, unset exported variables first so shell values do not override `.env.prod`.

```bash
unset NGINX_CONF LETSENCRYPT_EMAIL PRIMARY_DOMAIN SECONDARY_DOMAIN
```

Reload nginx with explicit HTTPS config:

```bash
NGINX_CONF=prod-https.conf docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml up -d --no-deps --force-recreate nginx
```

Open `https://YOUR_DOMAIN`.

### 9) Enable automatic renewal

Make script executable:

```bash
chmod +x scripts/renew-letsencrypt.sh
```

Add cron job (runs daily at 03:15):

```bash
crontab -e
```

Add:

```cron
15 3 * * * cd /root/app && ENV_FILE=.env.prod ./scripts/renew-letsencrypt.sh >> /var/log/letsencrypt-renew.log 2>&1
```

Test once manually:

```bash
ENV_FILE=.env.prod ./scripts/renew-letsencrypt.sh
```

### 10) Move an existing Vercel domain to this Droplet (HTTPS)

If your domain is currently serving from Vercel, use this cutover flow.

1. Keep Vercel live while preparing Droplet.
2. Ensure app and nginx are already running on Droplet (`prod-http.conf`).
3. In your DNS provider, update records for your domain to the Droplet IP:

- `A` for root/apex (for example `@`) -> `YOUR_DROPLET_IP`
- `A` for `www` -> `YOUR_DROPLET_IP`

If your DNS is managed in Vercel DNS, update these records there.

4. Wait for DNS propagation and verify:

```bash
dig +short YOUR_DOMAIN
dig +short www.YOUR_DOMAIN
```

Both should return your Droplet IP.

5. Issue certificate after DNS points to Droplet:

```bash
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml run --rm certbot \
	certonly --webroot -w /var/www/certbot \
	--email "$LETSENCRYPT_EMAIL" --agree-tos --no-eff-email \
	--cert-name portfolio \
	-d "$PRIMARY_DOMAIN" -d "$SECONDARY_DOMAIN"
```

6. Switch `.env.prod` to HTTPS mode:

```bash
NGINX_CONF=prod-https.conf
```

Then apply:

```bash
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml up -d nginx
```

7. Validate HTTPS:

```bash
curl -I https://YOUR_DOMAIN
curl -I https://www.YOUR_DOMAIN
```

You should see successful HTTPS responses.

8. Optional cleanup in Vercel project settings:

- Remove the custom domain from your old Vercel project.
- Keep DNS only in one place (avoid mixed management).

### Downtime and rollback

- DNS cutover can take minutes to hours depending on TTL.
- If something breaks, temporarily point `A` records back to previous Vercel target while you fix Droplet.

### Troubleshooting Notes (From Real Deployment)

- If `docker compose ... config` still shows `prod-http.conf` after you changed `.env.prod` to `prod-https.conf`, your shell likely has exported variables overriding `.env.prod`.

Use:

```bash
unset NGINX_CONF LETSENCRYPT_EMAIL PRIMARY_DOMAIN SECONDARY_DOMAIN
```

Then verify resolved nginx mount:

```bash
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml config | sed -n '/nginx:/,/certbot:/p'
```

- On low-memory droplets (for example $6), first build can be slow. For routine updates, avoid `--build` unless dependencies or Dockerfile changed.

### Post-Deploy Checklist (Quick Ops)

Run these after major changes or as a regular health check.

1. Confirm services are up:

```bash
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml ps
```

2. Confirm HTTPS config is active in nginx:

```bash
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml exec -T nginx sh -lc 'grep -nE "listen 443|ssl_certificate" /etc/nginx/conf.d/default.conf'
```

3. Verify local and public HTTPS responses:

```bash
curl -kI https://localhost
curl -I https://yvnalvworks.com
curl -I https://www.yvnalvworks.com
```

4. Routine deploy (no rebuild):

```bash
git pull origin main
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml up -d app nginx
```

5. Rebuild only when dependencies or Dockerfile changed:

```bash
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml up -d --build app nginx
```

6. If compose picks the wrong nginx config, clear exported shell variables:

```bash
unset NGINX_CONF LETSENCRYPT_EMAIL PRIMARY_DOMAIN SECONDARY_DOMAIN
```



## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
