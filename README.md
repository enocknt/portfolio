<div align="center">

# Enock Gomes Neto — Personal Site

**Bilingual (PT/EN) portfolio and résumé site**, built with [Astro](https://astro.build) and Tailwind CSS.

Live at [enock.com.br](https://enock.com.br)

[![Deploy](https://github.com/enocknt/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/enocknt/portfolio/actions/workflows/deploy.yml)
[![Astro](https://img.shields.io/badge/Astro-^7.0-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

![Site preview](./public/og-image.png)

</div>

## About

This is the source for my personal site — an about-me / résumé / project showcase, replacing an older
[DeveloperFolio](https://github.com/saadpasta/developerFolio)-based template with a purpose-built Astro site.

- **Bilingual by design**: Portuguese is the default locale (unprefixed routes), English lives under `/en/`.
- **Real content only**: everything under `src/data/*.ts` was extracted and cross-checked against my PT/EN résumé
  PDFs and LinkedIn profile — no placeholder or lorem ipsum content anywhere.
- **Mirrored blog**: the blog section is a build-time mirror of my [dev.to](https://dev.to/enocknt) posts, fetched
  from the public dev.to API — no content duplication, no manual upkeep.
- **Privacy-conscious**: my email address never appears as plain text or a `mailto:` link in the rendered HTML;
  it's assembled from data attributes via JavaScript only on click, as a lightweight anti-scraping measure.

## Features

- ⚡ **Astro** with (mostly) zero client-side JavaScript — static HTML/CSS by default
- 🎨 **Tailwind CSS v4** with self-hosted variable fonts ([Inter](https://fontsource.org/fonts/inter), [Space Grotesk](https://fontsource.org/fonts/space-grotesk)) — no external font requests
- 🌐 **i18n** — full PT (default) / EN (`/en/`) parity, including hreflang tags
- 📝 **Blog mirror** — posts pulled live from the dev.to public API at build time
- 🔍 **SEO** — sitemap, hreflang, canonical URLs, Open Graph image, JSON-LD `Person` schema (email omitted)
- 📱 **PWA-ready** — web app manifest and full icon set
- 📊 **Privacy-friendly analytics** — [GoatCounter](https://www.goatcounter.com), production-only (gated to the `enock.com.br` hostname)
- ♿ **Accessibility** — verified with axe-core and full keyboard navigation, Lighthouse 100 on Accessibility/SEO/Best Practices, ~98–99 on Performance
- 🖼️ **Icons** rendered from [simple-icons](https://simpleicons.org/), no icon font
- ✉️ **Anti-scraping contact** — email assembled client-side on click, never present as static text/markup

## Tech stack

| Layer         | Choice                                                                 |
| ------------- | ----------------------------------------------------------------------|
| Framework     | [Astro](https://astro.build) 7                                        |
| Styling       | [Tailwind CSS](https://tailwindcss.com) 4 (`@tailwindcss/vite`)       |
| Typography    | `@fontsource-variable/inter`, `@fontsource-variable/space-grotesk`    |
| Icons         | [`simple-icons`](https://simpleicons.org)                             |
| Sitemap       | `@astrojs/sitemap`                                                    |
| Blog source   | [dev.to public API](https://developers.forem.com/api) (build-time fetch) |
| Hosting       | GitHub Pages, via a separate `enocknt/enocknt.github.io` repo         |
| CI/CD         | GitHub Actions (`.github/workflows/deploy.yml`)                       |

## Project structure

```
src/
├── data/          # Single source of truth for all content (typed .ts modules)
│   ├── site.ts        → name, headline, summary, skills
│   ├── experience.ts   → work history
│   ├── education.ts    → academic background
│   ├── courses.ts       → courses / certifications
│   ├── projects.ts      → open source & professional projects
│   ├── volunteering.ts  → volunteer work
│   ├── companies.ts     → company metadata (logos, links)
│   ├── icons.ts / techIcons.ts → icon mappings
│   └── blog.ts           → dev.to API fetch + typing
├── views/         # Shared Astro components, parametrized by `lang`
├── layouts/       # Page shells (head, meta tags, JSON-LD)
├── components/    # Smaller reusable UI pieces
├── i18n/          # Locale strings / helpers
└── pages/         # Thin per-locale wrappers over src/views
    ├── index.astro, projetos.astro, cursos.astro, blog/   (pt — default)
    └── en/index.astro, en/projects.astro, en/courses.astro, en/blog/
```

Content flows in one direction: **`src/data/*.ts` → `src/views/*.astro` (shared, `lang`-aware) → `src/pages/**/*.astro`
(thin per-locale wrapper)**. To update content, edit the data files — never the views or pages directly.

## Getting started

Requires Node.js ≥ 22.12.

```sh
npm install
npm run dev
```

The site will be available at `http://localhost:4321`.

### Available scripts

| Command           | Action                                  |
| ------------------ | ---------------------------------------- |
| `npm install`       | Install dependencies                     |
| `npm run dev`        | Start the local dev server               |
| `npm run build`      | Production build to `./dist/`            |
| `npm run preview`    | Preview the production build locally     |

## Deployment

The [`deploy.yml`](.github/workflows/deploy.yml) workflow builds the site and publishes the contents of `dist/`
to a separate GitHub Pages repository (following the `<username>/<username>.github.io` convention), keeping this
source repository decoupled from the deployed output.

To use this workflow with your own fork:

1. Update `site` in [`astro.config.mjs`](astro.config.mjs) and [`public/CNAME`](public/CNAME) with your own domain,
   and adjust `external_repository` in `deploy.yml` to point at your GitHub Pages repo.
2. Generate a dedicated SSH key pair (no passphrase) — this grants the workflow write access to that repo without
   using your personal credentials:
   ```sh
   ssh-keygen -t ed25519 -C "deploy key" -f deploy_key -N ""
   ```
3. Print each key to copy its contents:
   ```sh
   cat deploy_key.pub   # public key
   cat deploy_key       # private key
   ```
4. In your GitHub Pages repo → **Settings → Deploy keys → Add deploy key**: paste the contents of `deploy_key.pub`,
   checking **Allow write access**.
5. In this repo → **Settings → Secrets and variables → Actions → New repository secret**: name it `DEPLOY_KEY`,
   value = contents of `deploy_key` (the private key).
6. Delete the local `deploy_key` and `deploy_key.pub` files once the secrets are configured.

Once set up, the workflow runs on every **published GitHub release** (or manually via `workflow_dispatch`) — pushing
to `main` alone does not trigger a deploy, so you can commit freely and publish only when you're ready.

## License

Code is licensed under the [MIT License](./LICENSE).

Personal content — name, biography, résumé data, photos, and any other information identifying me — is **not**
covered by that license and may not be reused to represent or impersonate me.
