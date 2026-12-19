# Deployment

How the site goes live, how to check it, and how to take it back.

**Never push or merge to `main`, or deploy, unless the owner types the exact
words "push to prod".** Pushing another branch is safe: visitors do not see it.

## How it works

- Vercel builds `main` with `npm run build` and serves `dist/` at
  https://modernstepsaba.com. `www` and the `vercel.app` address belong to the
  same project. Every push to `main` goes live.
- A pull request gets its own preview address from Vercel.
- `vercel.json` holds response headers only. There are no environment
  variables, database or scheduled jobs.

## Going live

1. Work on a branch off `main` and open a pull request.
2. Every gate in [SKILLS.md](../../SKILLS.md) passes, and so do the checks on
   the pull request.
3. The owner looks at the preview, on a phone too, and confirms any changed
   claim about the service.
4. Wait for "push to prod". Then merge the pull request.
5. When Vercel reports the deployment as ready, run the checks below.

## Checking the live site

```bash
curl -sI https://modernstepsaba.com | head -1                      # HTTP/2 200
curl -sI https://modernstepsaba.com/no-such-page | head -1         # HTTP/2 404
curl -s https://modernstepsaba.com/sitemap.xml | grep -c '<loc>'   # the number of routes in src/data/pageHead.js
```

Then open the homepage, one city page and one service page, and check that the
phone and booking links are right. Do not book a consultation as a test.

## Taking it back

1. In the Vercel dashboard, use Instant Rollback to return to the previous
   production deployment. The owner decides, unless they already said yes.
2. Open a pull request that reverts the merge (`git revert -m 1 <merge commit>`),
   and merge it on the owner's word. After a rollback, Vercel does not put new
   pushes live until the rollback is undone in the dashboard.
