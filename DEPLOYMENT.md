# Deployment and CI

## Flow

1. Work on a branch, open a pull request against `main`.
2. **GitHub Actions (CI)** runs on the PR: `astro check`, `astro build`, then a
   smoke test on `dist/` (expected pages present, no broken internal link).
3. **Cloudflare Workers Builds** builds the branch and runs
   `npx wrangler versions upload`: a **preview version** with its own URL,
   posted on the PR. Production is not touched.
4. Merge into `main` → Workers Builds runs `npx wrangler deploy` → production
   (nolenor.com, www.nolenor.com, nolenor.fr, www.nolenor.fr).

Only `main` deploys to production.

## Cloudflare triggers (Workers → nolenor-website → Settings → Builds)

| Trigger | Branches | Deploy command |
| --- | --- | --- |
| Déployer la branche par défaut | `main` | `npx wrangler deploy` |
| Preview des branches (pas de prod) | `*` except `main` | `npx wrangler versions upload` |

Never put `wrangler deploy` on the non-production trigger: it promotes the
branch to production.

## Run the checks locally

```bash
npm run ci
```

## Rollback

Workers → nolenor-website → Deployments → pick an earlier version → Deploy,
or `npx wrangler rollback`.
