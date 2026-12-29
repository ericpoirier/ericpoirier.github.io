# Eric Poirier's blog

Personal blog of Eric Poirier — Web Development Team Lead at the Eclipse Foundation. Built with [Nuxt](https://nuxt.com), Nuxt Content and [Nuxt Studio](https://nuxt.studio), on the [solstice-nuxt](https://www.npmjs.com/package/@eclipsefdn/solstice-nuxt) base layer.

Live at [ericpoirier.ca](https://ericpoirier.ca), deployed via GitHub Pages.

## Commands

| Command | What it does |
|---|---|
| `nvm use` | Switches to the Node.js version in `.nvmrc` |
| `npm ci` | Installs the exact dependencies; run it after pulling changes to `package-lock.json` |
| `npm run dev` | Starts the site and Nuxt Studio at http://localhost:3000, drafts included |
| `npm run build` | Builds the static site into `.output/public`, as GitHub does |
| `npm run preview` | Serves the last build at http://localhost:4000 (needs Python 3) |
| `npx nuxt cleanup` | Deletes Nuxt's generated files and caches |
| `grep -l "visibility: editors" content/articles/*.md` | Lists the drafts |

To start a post, copy the front matter under [Writing](#writing) into a new file in `content/articles/`, or create it in Studio.

## Local development

Needs Node.js 22.22.3 or later; `.nvmrc` has the version CI uses.

```bash
nvm use
npm ci
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000), drafts included.

## Writing

Posts are Markdown files in `content/articles/`; the file name is the address. Edit them by hand, or in Nuxt Studio, which opens from the button at the bottom left of any page during `npm run dev`. Studio writes to the files on disk, so commit and push as usual to publish.

```yaml
title: ""
date: YYYY-MM-DD
description: ""
category: Drupal # or Open source, Web development, AI, Meta
tags: []
visibility: editors # a draft; remove this line to publish
```

The build stops, and names the file, when a post or page has a missing or unknown value here, or has `draft`, `status: draft`, `published: false` or an empty `visibility`. Drafts can be incomplete. A page below a draft, such as `notes/one.md` when `notes/index.md` is a draft, must be marked as a draft too.

Put anything that starts with a colon in backticks, such as `:hover`: Nuxt Content reads a bare `:word` as a component and drops it.

A draft stays out of the pages, the feeds and the sitemap, but its text is still in this public repository and in the content database the build publishes.

Writing style and SEO guidelines are in [`CLAUDE.md`](CLAUDE.md). The home page's texts are in `content/data/home.yml`, the categories in `shared/topics.ts`.

## Build and deployment

```bash
npm run build     # static files in .output/public
npm run preview   # serves them at http://localhost:4000
```

- Pushing to `main` runs `.github/workflows/deploy.yml`: build, internal link check, deploy to GitHub Pages.
- Pull requests and other branches run `.github/workflows/check.yml`: the same build and link check, no deploy.
- The site's address is `https://ericpoirier.ca` unless the repository variable `SITE_URL` sets another.

Studio's online editor (`/_studio`) needs a server, which GitHub Pages doesn't have, so the build leaves Studio out.

## Code

- `app/`: the pages, components and styles (`app/assets/css/main.css`).
- `server/`: the RSS feeds, `/index.xml` and `/articles/index.xml`.
- `nuxt.config.ts`: what the site changes in the base layer.
- `public/tags/`, `public/categories/`: redirects from the old Hugo addresses.

## License

Code is MIT licensed (see [LICENSE](LICENSE)). Article content under `content/` is © Eric Poirier.
