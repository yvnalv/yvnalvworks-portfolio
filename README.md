This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Run with Docker + nginx (Local)

This project includes:

- `Dockerfile` for the Next.js app
- `docker-compose.yml` for app + nginx
- `nginx/default.conf` as reverse proxy config

### Prerequisites

- Docker Desktop installed and running

### Start

```bash
docker compose up -d --build
```

Open `http://localhost:8080`.

By default this setup maps nginx to host port `8080` to avoid conflicts on local machines.
If you want another port, set `NGINX_PORT` before running compose.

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

Set domain DNS `A` records:

- `PRIMARY_DOMAIN` -> droplet public IP
- `SECONDARY_DOMAIN` -> droplet public IP

Wait until DNS resolves to your droplet.

### 6) Start app + nginx in HTTP mode

```bash
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml up -d --build app nginx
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

Reload deployment:

```bash
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml up -d nginx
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
15 3 * * * cd /home/YOUR_USER/app && ENV_FILE=.env.prod ./scripts/renew-letsencrypt.sh >> /var/log/letsencrypt-renew.log 2>&1
```

Test once manually:

```bash
ENV_FILE=.env.prod ./scripts/renew-letsencrypt.sh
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
