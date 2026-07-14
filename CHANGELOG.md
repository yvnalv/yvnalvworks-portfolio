# Changelog

All notable changes to this project are documented here.
Format loosely follows [Keep a Changelog](https://keepachangelog.com/);
dates are `YYYY-MM-DD`.

## [Unreleased]

### Added
- `docs/` documentation set: project plan, roadmap, architecture, content model,
  security, deployment, and ADRs for the CMS migration.
- Decision to migrate to Payload CMS 3 + Postgres (self-hosted), phased rollout
  (see [ADR-0001](docs/adr/0001-cms-choice.md)).

### Known issues (tracked for migration)
- 2 article links 404 (`used-car-price-prediction`, `energy-monitoring-system`)
  — no detail page exists.
- Inconsistent contact email across pages.
- Content duplication across 9 service pages.
- No security headers; Docker runs as root; `images.unoptimized` enabled.

## History (pre-changelog)

Prior work is captured in git history — static portfolio built with Next.js 15,
Dockerized, deployed to a DigitalOcean droplet with nginx + Let's Encrypt.
Notable commits: production Docker/nginx setup, HTTPS config, image path fixes.
