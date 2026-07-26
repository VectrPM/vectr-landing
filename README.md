# Vectr — Landing Page

The marketing site for Vectr, served at **vectr.so**. The product itself lives in the sibling
`vectr/` repo and is served at **app.vectr.so**.

Split out of `vectr/apps/web` so marketing can ship independently of the app.

## Running it

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

`pnpm build` / `pnpm start` for a production build, `pnpm lint` and `pnpm typecheck` for checks.

## Routes

| Route            | What it is                                        |
| ---------------- | ------------------------------------------------- |
| `/`              | Hero + footer (`components/landing/MarketingHero`) |
| `/about`         | Company story                                      |
| `/careers`       | Open roles                                         |
| `/community`     | Discord / LinkedIn / docs links                    |
| `/contact`       | Contact details                                    |
| `/documentation` | Product docs overview                              |
| `/pricing`       | Plans                                              |

## Linking to the app

Anything that leaves marketing for the product — sign in, sign up, dashboard — goes through
`src/lib/site.ts`, which builds absolute URLs off `NEXT_PUBLIC_APP_URL` (defaults to
`https://app.vectr.so`). Point that at `http://localhost:3000` when running the app locally.

Never use a bare `<Link href="/login">` here; that route doesn't exist on this domain.

The app redirects its own unmatched paths back here: `app.vectr.so/pricing` 307s to `vectr.so/pricing`.
That mapping lives in `MARKETING_ROUTES` in the app repo (`apps/web/src/lib/marketing-site.ts`) —
add any new route here to that list too, or the deep link falls back to `vectr.so`.
