# kreegreens-store

The new Kreegreens online store: website, admin panel, Android app and API in one Turborepo.
The old site (kreegreens.co.in) lives in its own repo and is never changed from here.

| Folder | What it is | Runs on |
|---|---|---|
| `apps/web` | Next.js storefront | http://localhost:3000 |
| `apps/admin` | Next.js admin panel | http://localhost:3001 |
| `apps/api` | Express 5 + Prisma API | http://localhost:4000/v1/health |
| `apps/mobile` | Expo Android app | `pnpm --filter @kreegreens/mobile start` |
| `packages/shared` | Zod schemas, types, constants | used by all apps |
| `packages/db` | Prisma schema and client | used by the API only |
| `packages/config` | shared TypeScript settings | |

## First run

```bash
corepack enable          # gives you the pnpm version pinned in package.json
pnpm install
cp apps/api/.env.example apps/api/.env          # fill in values
cp packages/db/.env.example packages/db/.env    # fill in values
pnpm db:generate
pnpm dev                 # web + admin + api together
```

## Everyday commands

| Command | What it does |
|---|---|
| `pnpm dev` | web, admin and api together |
| `pnpm turbo dev --filter=@kreegreens/web` | only the storefront |
| `pnpm turbo dev --filter=@kreegreens/api --filter=@kreegreens/web` | API + storefront |
| `pnpm build` | build everything (cached when nothing changed) |
| `pnpm turbo lint typecheck` | the same checks CI runs |
| `pnpm db:migrate` | create and apply a migration locally |

## Branches

`main` = production, `develop` = staging, feature branches through pull requests.
