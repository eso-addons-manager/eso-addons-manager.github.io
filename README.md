# ESO Addons Manager — Website

This independent site presents [ESO Addons Manager](https://github.com/powerbq/eso-addons-manager), a desktop add-on manager for The Elder Scrolls Online. Visit the site at [eso-addons-manager.github.io](https://eso-addons-manager.github.io/).

This community-created site is not affiliated with, endorsed by, or sponsored by ZeniMax Media Inc. or Bethesda Softworks. The desktop app and its releases are maintained by [powerbq](https://github.com/powerbq).

## Stack and structure

The site uses Astro, TypeScript and CSS. Pages CMS edits content stored as JSON and Markdown. GitHub Actions builds and publishes the five static language versions to GitHub Pages.

[English](https://eso-addons-manager.github.io/) · [Français](https://eso-addons-manager.github.io/fr/) · [Deutsch](https://eso-addons-manager.github.io/de/) · [Español](https://eso-addons-manager.github.io/es/) · [Українська](https://eso-addons-manager.github.io/uk/)

| Path | Purpose |
| --- | --- |
| [website/](./website/) | Astro project, npm lockfile and build configuration |
| [website/src/pages/](./website/src/pages/) | Homepage, 404 and static endpoints |
| [website/src/components/](./website/src/components/) and [website/src/styles/](./website/src/styles/) | Layout components, homepage sections and styling |
| [website/src/content/](./website/src/content/) | JSON copy and Markdown setup steps by language |
| [website/public/](./website/public/) | Brand assets and screenshots |
| [website/scripts/](./website/scripts/) and [website/tests/](./website/tests/) | Release refresh, build verification and tests |
| [.pages.yml](./.pages.yml) | Pages CMS fields and media directories |
| [.github/workflows/](./.github/workflows/) | Preview checks and production deployment |

## Run locally

Use Node.js 26 and npm to match CI. From the repository root, run:

~~~sh
cd website
npm ci
npm run dev
~~~

Run the checks and create a production build from the `website/` directory:

~~~sh
npm run lint
npm run check
npm test
npm run build
npm run verify:build
~~~

The build writes to `website/dist/`. To serve it locally, run:

~~~sh
npm run preview -- --host 127.0.0.1 --port 4321
~~~

Open [localhost:4321](http://127.0.0.1:4321/).

## Edit content with Pages CMS

Sign in to [Pages CMS](https://app.pagescms.org/) with GitHub and open the site repository. The Pages CMS GitHub App needs write access to the repository. Select a branch and open the section for the language you want to edit. Use a branch based on current `main` for drafts. Saving approved content on `main` starts production deployment.

## Releases and deployment

During production builds, Astro reads stable release metadata and download assets from the desktop app's public GitHub Releases API. If a live request fails, it uses the last valid published snapshot when available, then the bundled snapshot. Local builds use the bundled snapshot by default.

The production workflow runs on pushes to `main`, on demand and at minute 17 of each UTC hour. A scheduled run compares the website commit and release data with the published snapshot. GitHub Pages receives `website/dist/` after build verification. Check the published commit in [release data](https://eso-addons-manager.github.io/_data/releases.json).

See the [maintenance guide](./website/README.md) for branch previews, troubleshooting and rollback.

## License

MIT. See [LICENSE](./LICENSE).
