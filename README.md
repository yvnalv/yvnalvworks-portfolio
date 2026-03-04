This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Run with Docker + nginx (Local)

This project includes:

- `Dockerfile` for the Next.js app
- `docker-compose.yml` for app + nginx
- `nginx/default.conf` as reverse proxy config

### Generate local self-signed certificate (required for HTTPS)

Create cert files under `nginx/ssl` using Docker (no OpenSSL install needed on your machine).

PowerShell:

```powershell
New-Item -ItemType Directory -Force nginx/ssl | Out-Null
docker run --rm -v "${PWD}/nginx/ssl:/certs" alpine/openssl req -x509 -nodes -newkey rsa:2048 -keyout /certs/localhost.key -out /certs/localhost.crt -days 365 -subj "/CN=localhost"
```

Bash:

```bash
mkdir -p nginx/ssl
docker run --rm -v "$(pwd)/nginx/ssl:/certs" alpine/openssl req -x509 -nodes -newkey rsa:2048 -keyout /certs/localhost.key -out /certs/localhost.crt -days 365 -subj "/CN=localhost"
```

### Prerequisites

- Docker Desktop installed and running

### Start

```bash
docker compose up -d --build
```

Open `http://localhost:8080`.
Open `https://localhost:8443` for HTTPS (browser warning is expected with self-signed cert).

By default this setup maps nginx to host port `8080` to avoid conflicts on local machines.
If you want another port, set `NGINX_PORT` (HTTP) and `NGINX_SSL_PORT` (HTTPS) before running compose.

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

## Notes for VPS (DigitalOcean)

Use the same files from this repository on your VPS. You do not need to create another Dockerfile directly on the VPS.

Typical steps on VPS:

1. Install Docker + Docker Compose plugin.
2. Clone this repository.
3. Run:

```bash
NGINX_PORT=80
docker compose up -d --build
```

On PowerShell:

```powershell
$env:NGINX_PORT="80"
docker compose up -d --build
```

4. Point your domain DNS A record to VPS IP.
5. Add HTTPS (Let's Encrypt/certbot or a proxy like Caddy/Traefik).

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
