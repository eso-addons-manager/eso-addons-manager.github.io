# ESO Addons Manager website

The static site runs at [eso-addons-manager.github.io](https://eso-addons-manager.github.io/). It presents the [ESO Addons Manager desktop application](https://github.com/powerbq/eso-addons-manager). The site uses Astro, TypeScript, CSS, JSON and Markdown, and publishes to GitHub Pages through GitHub Actions. Pages CMS provides browser-based editing. This setup uses public repositories and free hosting, with no required monthly fees.

## Run locally

Use Node.js 26 to match CI. Run these commands from the repository root.

~~~sh
cd website
npm ci
npm run dev
~~~

Open the URL printed by Astro. Run the production build and its checks from the same directory.

~~~sh
npm run lint
npm run check
npm test
npm run build
npm run verify:build
npm run preview -- --host 127.0.0.1 --port 4321
~~~

The static output is in `website/dist/`. Open [localhost:4321](http://127.0.0.1:4321/) to review it. By default, local builds use the bundled release snapshot. To exercise the live release API in PowerShell, set `$env:ESO_RELEASE_MODE = 'live'` before `npm run build`. Run `Remove-Item Env:ESO_RELEASE_MODE` afterward to restore the default. In Bash, use `ESO_RELEASE_MODE=live npm run build`.

## Edit the site

| Location relative to the repository root | Purpose |
| --- | --- |
| `website/astro.config.mjs` | Static output, canonical site URL and Markdown processor |
| `website/src/pages/` | Home, 404, discovery files, screenshots and release JSON endpoints |
| `website/src/layouts/`, `website/src/components/` | HTML shell, reusable UI and homepage sections |
| `website/src/styles/` | Design tokens, global styles and typography |
| `website/src/content/en/` | English copy and Markdown setup steps |
| `website/src/content.config.ts`, `website/src/data/content-schema.ts` | Collection and shared validation schemas |
| `website/src/data/github.ts`, `website/src/data/releases.ts` | Release fetching, validation and package selection |
| `website/public/` | Brand assets and screenshots |
| `.pages.yml`, `.github/workflows/` | CMS forms and CI/deployment |

Edit sections in `website/src/components/sections/`, shared UI in `website/src/components/ui/`, and global colors and spacing in `website/src/styles/tokens.css`. Store editorial copy under `website/src/content/en/`. Update the content schema and matching CMS form together when adding fields. For an indexed page, add an Astro file under `website/src/pages/`, use the base layout and SEO metadata, and include its root-relative route in the sitemap. Verify the direct URL, refresh and inbound links. Add a locale only after its routes and translations are agreed. The English site keeps `/`. Give the new locale its own content, collection entries, CMS forms, canonical URLs and language metadata, then verify navigation and alternate-language links.

## Edit with Pages CMS

1. Open [Pages CMS](https://app.pagescms.org/) and select **Sign in with GitHub**. Install the GitHub App on the repository owner account if needed, then grant it write access to **eso-addons-manager.github.io**.
2. Open the site repository and choose a preview branch based on current `main` under **Branches**. Select a form such as **FAQ**, **Getting Started steps** or **Gallery**, enter the change and select **Save**. Supply descriptive alt text for gallery images.
3. In GitHub, open **Actions → Astro website** and choose the pull request run for the CMS change. To preview a branch on demand, select **Run workflow** and choose that branch. Download the preview ZIP from **Artifacts**. The `siteSha` in `_data/releases.json` identifies the built commit.
4. Save approved content on **Branches → main** for production. Review the matching **Deploy website to GitHub Pages** run and confirm the resulting `siteSha` at [release data](https://eso-addons-manager.github.io/_data/releases.json).

## Releases and deployment

Production builds read the public GitHub REST API for `powerbq/eso-addons-manager`, validate the stable release and include supported download assets and the checksum file. If the API fails during a live build, the build uses the last valid published release snapshot when available and then the bundled one. The browser uses static HTML and data files.

The deploy workflow runs on pushes to `main`, on demand and hourly at minute 17 UTC. Scheduled runs compare the release fingerprint and site SHA to the published snapshot and skip unchanged releases. When GitHub Actions builds a new version, it runs lint, type checks, tests, content validation and artifact verification before publishing. The deployment checks that the build still matches `main`. In GitHub, **Settings → Pages → Build and deployment → Source** should show **GitHub Actions**. To rebuild production on demand, open **Actions → Deploy website to GitHub Pages → Run workflow**, select **main** and confirm.

## Troubleshooting and rollback

| Symptom | Check |
| --- | --- |
| CMS cannot save | Confirm the branch, app installation and code write access. Check **Code → Commits** before retrying. If a timeout repeats, inspect the save POST under **DevTools → Network** and record its time, HTTP status and request ID. |
| CI fails | Open the failed job and step in Actions. Reproduce lint, types, tests or build locally on the same SHA. |
| Published page appears stale | Compare `siteSha` in the release JSON to the successful deployment SHA. Check the scheduled run for its release-source decision. |
| Asset, link or 404 fails | Run `npm run verify:build` and check the public route from the root URL. |

To roll back a content or code change, branch from current `origin/main` and run `git revert <commit-sha>` for the change that introduced the problem. Review the revert, run the checks above and integrate it into `main` through a pull request. The normal GitHub Actions workflow builds the corrected Astro site. Confirm that the published `siteSha` matches the successful deployment and check the homepage, downloads and 404. [The migration plan](../MIGRATION_PLAN.md) records the project history.
