# Setup & deployment

Step-by-step to get your own copy live. Most of the *content* work is faster with Claude — see
**[CLAUDE.md](./CLAUDE.md)**. This file covers the parts you do yourself (GitHub + domain + secrets).

## 0. Prerequisites

- **Node 20+** and npm.
- A **GitHub account**.
- (Optional) A **custom domain** and access to its DNS.
- (Optional, for live citation counts) a **[SerpAPI](https://serpapi.com)** account (free tier is plenty).

## 1. Create your repo from this template

On GitHub, click **“Use this template” → “Create a new repository.”** (Or clone, then
`git remote set-url origin <your repo>`.) Then locally:

```bash
git clone https://github.com/<you>/<your-repo>.git
cd <your-repo>
npm install
npm run dev          # http://localhost:4321
```

## 2. Customize

Edit `src/data/site.ts` first (lab name, PI, institution, contact, social, nav). Then replace the
placeholder content in `src/content/` and the favicon in `public/`. The guided way is **Claude** —
open **[CLAUDE.md](./CLAUDE.md)** and follow it.

Verify a clean build before deploying:

```bash
npm run build
```

## 3. Deploy to GitHub Pages

This template deploys via **GitHub Actions** (`.github/workflows/deploy.yml`), which builds Astro and
publishes on every push to your default branch.

1. Push your changes to the default branch (`main` or `master`).
2. In your repo: **Settings → Pages → Build and deployment → Source → “GitHub Actions.”**
   **⚠️ This step is required** — if Source is left on “Deploy from a branch,” Pages will try to
   serve raw source files and the site won’t work.
3. Push again (or re-run the **Deploy to GitHub Pages** workflow from the **Actions** tab). When it
   goes green, your site is live at `https://<you>.github.io/<repo>/` (or your custom domain).

## 4. Custom domain (optional but recommended)

**With a custom domain** (e.g. `lab.example.edu`):

1. Put the bare host in **`public/CNAME`** (one line, no `https://`), e.g. `lab.example.edu`.
2. Set `site: 'https://lab.example.edu'` in **`astro.config.mjs`** (leave `base` unset).
3. In **Settings → Pages → Custom domain**, enter the domain and save; enable **Enforce HTTPS**.
4. Add the DNS records GitHub asks for (a `CNAME` record for a subdomain, or apex `A`/`ALIAS`
   records). See GitHub’s “Managing a custom domain for your GitHub Pages site.”

**Without a custom domain** (project page at `username.github.io/repo`):

- Delete `public/CNAME`.
- In `astro.config.mjs` set `site: 'https://<you>.github.io'` and `base: '/<repo>'`.

## 5. Weekly Google Scholar metrics (optional)

`.github/workflows/refresh-citations.yml` runs every Monday (and on demand). It updates the total
citations, h-index, i10-index and citations-per-year graph on your profile page, and the "Cited by" count on each paper. It’s a
**no-op until you add credentials**, and the metrics stay hidden on the live site until then.

Google Scholar has no official API, so this uses [SerpAPI](https://serpapi.com), which reads your
public Scholar profile. To enable it:

1. Add your Google Scholar link as `scholar:` in your file in `src/content/people/`.
2. Create a SerpAPI account and copy your private API key.
3. In the repo on github.com: **Settings → Secrets and variables → Actions → New repository secret**.
   Name it `SERPAPI_KEY` and paste the key. Never put the key in a file in the repo.
4. Push, then run **Actions → Refresh Scholar citations → Run workflow** to test it.

The job commits the new numbers itself, so click **Fetch / Pull** in GitHub Desktop before you edit.

## 6. Keep it updated

- **New papers / people / photos:** add Markdown files under `src/content/…` (Claude can do this).
- **Anything you push to the default branch redeploys automatically.**
- The figures gallery only shows entries with `rightsConfirmed: true` — keep that honest.
