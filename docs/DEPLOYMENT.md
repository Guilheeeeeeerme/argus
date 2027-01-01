# Argus — deployment

The public guest MVP is a static site on Hostinger: DNS `argus.gflab.dev`, Caddy on the VPS `82.25.74.147`, files under `/opt/argus-guest/current`. There is no login, API, database, camera pipeline, Gemini, or JEV on this public surface.

The retired Dokploy / `ferredemo.dev` stack is not a deploy path. Do not restore `app.argus.ferredemo.dev`, `triage.argus.ferredemo.dev`, or `api.argus.ferredemo.dev`. Cloudflare Pages is not a publication target. Leftover `https://argus-app.pages.dev` is an unrelated operations console and is not republished.

## What runs where

| Place | What |
| --- | --- |
| Public guest | `https://argus.gflab.dev` — static `apps/guest` build |
| DNS | Hostinger A `argus.gflab.dev` → `82.25.74.147` |
| Edge | Shared Caddyfile `/opt/decision-service/Caddyfile`, `file_server` of the guest dist |
| Operator publish | SSH copy of `apps/guest/dist` to `/opt/argus-guest/releases/<sha>` and symlink `current` |
| GitHub Actions | `deploy.yml` and `pages.yml` are `workflow_dispatch` only and fail closed. They do not deploy Dokploy, GHCR, or Pages |

Publication is an operator step. A push to `main` does not put the guest on the VPS.

## Local guest

```bash
npm run test:guest
npm run lint -w ./apps/guest
npm run build:guest
npm run preview -w ./apps/guest
```

The visitor sees account `Argus Demo Brasil`, units `Distrito Vias — Trânsito` and `Distrito Orla — Costa`, six labeled camera placeholders, and example cases. Action buttons stay disabled. Reloading shows the same fixture.

## Rollback

Point the `current` symlink at the previous release SHA, or remove the Caddy site block and the `argus` DNS A record. Do not restore `ferredemo.dev` hosts. Do not republish leftover Pages.

## Retired stack

`deploy/compose.prod.yml`, GHCR images, Supabase schema `argus`, R2 frames, and the old Dokploy webhook remain in the repository as historical source. They are not the live guest path. Do not rewrite `DATABASE_URL` / `ADMIN_DATABASE_URL`. Do not run keepalive against a guest that has no API.
