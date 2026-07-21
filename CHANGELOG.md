# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.1] - 2026-07-21

### Fixed

- Published posts were missing from the blog. dev.to's CDN keys the articles endpoint on `Accept-Encoding` and was serving an hours-stale gzip variant, so the build received an empty list and published an empty blog. The build and the fingerprint script now request an uncompressed response.
- A failed or empty dev.to response now fails the build instead of silently publishing a blog with no posts, so a transient outage can no longer wipe the blog from the live site.

## [1.1.0] - 2026-07-21

### Added

- Weekly scheduled deploy that keeps the blog in sync with dev.to without a manual trigger.
- `scripts/blog-fingerprint.py`, which hashes the dev.to posts the blog mirrors (title, excerpt, tags, date) so new, edited and removed posts are all detected.

### Changed

- Scheduled runs now check that fingerprint against the published one and skip the build and deploy entirely when nothing changed, so a quiet week never produces a deploy. Releases and manual runs still deploy unconditionally.
- Scheduled runs also skip deploying when dev.to cannot be reached, so a failed fetch can never publish an empty blog.

## [1.0.0] - 2026-07-21

### Added

- Bilingual personal site (Portuguese default, English under `/en/`) built with Astro and Tailwind CSS v4.
- Content sections: about, skills, experience, education, courses, projects, volunteering.
- Blog section mirroring posts from the [dev.to](https://dev.to/enocknt) public API at build time.
- SEO: sitemap with `lastmod`/`changefreq`/`priority`, hreflang, canonical URLs, Open Graph image, `og:locale`, and Twitter card tags.
- Rich structured data: JSON-LD `Person` (with `knowsAbout`, `worksFor`, `alumniOf`) and `WebSite` schema, plus `rel="me"` identity links.
- `llms.txt` summarizing the site for AI crawlers and agents.
- PWA support: web app manifest (`id`, `lang`, `dir`) with standard, maskable, and Apple touch icons.
- Self-hosted assets only — variable fonts and avatar (WebP), no third-party requests.
- Privacy-friendly analytics via GoatCounter, scoped to production only.
- Accessibility: full keyboard navigation, localized ARIA labels, reduced-motion support; Lighthouse 100 on Accessibility/SEO/Best Practices.
- Anti-scraping contact method: email assembled client-side on click, never present as static text.
- Localized, indexing-aware 404 page (`noindex`, bilingual copy).
- Automated deploy workflow publishing to `enocknt.github.io` via GitHub Actions, triggered on release; the published repository carries a generated README and license.
- `README.md` and `LICENSE` (MIT) for the public repository.

[1.1.1]: https://github.com/enocknt/portfolio/releases/tag/v1.1.1
[1.1.0]: https://github.com/enocknt/portfolio/releases/tag/v1.1.0
[1.0.0]: https://github.com/enocknt/portfolio/releases/tag/v1.0.0
