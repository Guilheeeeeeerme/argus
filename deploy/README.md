# Argus — production deployment

The live public surface is the static guest at `https://argus.gflab.dev`.

| Path | Role |
| --- | --- |
| `apps/guest` | Static demo: fixture, no API |
| Operator SSH | Copy `apps/guest/dist` to `/opt/argus-guest/releases/<sha>` on the Hostinger VPS |
| Caddy | `file_server` behind `argus.gflab.dev` |
| `.github/workflows/deploy.yml` | Dispatch-only refusal of the retired Dokploy path |
| `.github/workflows/pages.yml` | Dispatch-only guest build; refuses Pages publication |

`compose.prod.yml`, Dockerfiles, and `migrate.sh` describe the retired API/worker stack. Do not use them to publish the guest. Do not call a Dokploy webhook. Do not poll `api.argus.ferredemo.dev`.

## Guest rollback

Repoint `/opt/argus-guest/current` to the previous release directory. If the hostname must come down, remove only the `argus.gflab.dev` Caddy block and the Hostinger A record. Leave the other live `gflab.dev` hosts untouched.
