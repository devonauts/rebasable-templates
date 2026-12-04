# Rebasable templates

One-click templates for [Rebasable](https://rebasable.com/templates). Each folder is a working app with a
`rebasable.yaml` next to it. Deploy one from the gallery, or copy a folder into your own repository and keep the
same file: it works there unchanged.

[![Deploy to Rebasable](https://rebasable.com/deploy.svg)](https://dashboard.rebasable.com/deploy?template=express)

| Template | Runtime | Instance | In the gallery |
|---|---|---|---|
| [Express](express/) | node | free | yes |
| [Next.js](nextjs/) | node | free | yes |
| [React Router (Remix)](react-router/) | node | free | yes |
| [Astro static site](astro/) | static | static | yes |
| [Vite + React](vite-react/) | static | static | yes |
| [Django + Postgres](django/) | python | free | yes |
| [FastAPI](fastapi/) | python | free | yes |
| [Flask](flask/) | python | free | yes |
| [Rails + Postgres](rails/) | docker | free | yes |
| [Laravel + Postgres](laravel/) | docker | free | yes |
| [Go Fiber](go-fiber/) | go | free | yes |
| [Rust Axum](rust-axum/) | rust | free | yes |
| [Phoenix](phoenix/) | docker | free | yes |
| [Bun + Hono](bun-hono/) | bun | free | yes |
| [Strapi + Postgres](strapi/) | node | standard | yes |
| [Ghost](ghost/) | image | starter | yes |
| [n8n + Postgres](n8n/) | image | starter | yes |
| [Metabase](metabase/) | image | standard | yes |
| [Workflows starter (TypeScript)](workflow-ts/) | node | starter | not yet |
| [Workflows starter (Python)](workflow-python/) | python | starter | not yet |

## How the gallery deploys a template

The dashboard reads `<slug>/rebasable.yaml` from this repository, points every service at the folder
(`repo`, `branch: main`, `rootDir: <slug>`), turns auto deploy off and renames resources when a name is taken
(`django`, `django-2`, ...). Pushes here never redeploy customer apps. Copy the folder to your own repo when you want
deploy on push.

## Adding a template

1. Add `<slug>/` with the app, a `/healthz` (or similar) endpoint and a `rebasable.yaml`. Name resources `<slug>` or
   `<slug>-something` so the gallery can rename them.
2. Add an entry to `catalog.json`.
3. `node tools/seed-sql.mjs` regenerates `packages/db/migrations/0660_dx_templates_seed.sql`. For an already-deployed
   database, add the row with a new migration or `POST /v1/templates` (admin).
4. Guides: `apps/web/src/content/guides/{en,es}/<slug>.md`.
5. `./publish.sh` pushes this folder to github.com/devonauts/rebasable-templates.
