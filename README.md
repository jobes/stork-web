# STORK Website (Astro + Starlight)

Static website for [STORK](https://stork-nav.app). Migrated from the approved HTML/CSS visual prototype to Astro while preserving its appearance.

## Quick start

```bash
npm install
npm run dev
```

Visit http://localhost:4321. Production build: `npm run build`; upload the generated `dist/` directory to a static web host.

Before publishing and after deployment, use the
[production checklist](PRODUCTION-CHECKLIST.md) for the 36-page review, hosting,
SEO, crawler access, performance, accessibility and search-indexing follow-up.

## Apache hosting

`public/.htaccess` is copied to `dist/.htaccess` during the build. Upload it as a
hidden file into the same document root as `index.html`, merging with any existing
hosting rules. It configures a real `/roadmap/` redirect, explicit `index.html`
and directory-slash redirects, the STORK error page, cache policies, text
compression and Pagefind binary content types. It requires Apache 2.4 and hosting
permission for the corresponding `.htaccess` directives. Optional module blocks
take effect only when the host enables those modules.

The canonical host is `https://stork-nav.app`. The production review observed an
apex-to-`www` redirect at the hosting proxy. Disable that redirect in the hosting
panel or through provider support before enabling the commented `www`-to-apex
rule in `.htaccess`; enabling both directions creates a redirect loop. Keep the
host's HTTP-to-HTTPS redirect enabled. Path-normalization rules explicitly target
HTTPS to avoid the observed proxy-related downgrade. Until the proxy setting is
corrected, those paths may still incur an extra domain redirect.

After uploading, verify the actual responses: canonical pages should return
`200`; `/roadmap/`, `/app` and `/app/index.html` should redirect permanently to
their canonical paths; an unknown route should return `404` with STORK navigation.
Check gzip on JavaScript, `public, max-age=300` on HTML and sitemaps, and the
one-year immutable policy only on content-hashed `_astro/` assets. Other static
assets have a one-hour lifetime; errors use `no-store`. HiSpeed Cache stays enabled.
Purge its stored content once after uploading a complete release so existing
entries with the previous lifetime are replaced. Retain the previous deployment
for rollback.
Astro's development and preview servers do not execute `.htaccess`.

Upload new `_astro/` and Pagefind files before replacing the HTML. Preserve older
generated assets on the server while cached HTML or open browser tabs may still
reference them; do not deploy by deleting those asset directories first. Changing
the cache policy does not shorten the lifetime of responses already cached under
the old policy. For the initial transition from Aruba's default caching, retain
the previous assets for at least 12 hours and clear the hosting cache after the
upload. Asset retention also protects browsers that have not yet refreshed HTML.

The retired `/identity/` proposals and its three `assets/mark-*.svg` files are
excluded from the build. Remove their old copies from the server when deploying;
the included rewrite rules also return `404` for them if an additive upload leaves
those copies behind.

Directive references: Apache's [redirect flags](https://httpd.apache.org/docs/2.4/rewrite/flags.html),
[response headers](https://httpd.apache.org/docs/2.4/mod/mod_headers.html) and
[gzip compression](https://httpd.apache.org/docs/2.4/mod/mod_deflate.html).

## Formatting

Run `npm run format` to format source files, configuration, and documentation.
Run `npm run format:check` to check formatting without changing files.
Generated output, dependencies, and the npm lockfile are excluded.

## Content workflow

- Public pages: `src/pages/`
- Documentation: `src/content/docs/*.md` (Starlight content collection)
- DroneCAN reference images: `tools/docs-screenshots/dronecan-manifest.json` records the source commit, original golden paths, dimensions and hashes of the lossless WebP assets in `public/assets/dronecan/`. These are rendered Flutter interfaces with simulated data.
- App feature catalog: `src/data/app-features.ts` (implementation summaries and source documentation links)
- Hardware registry: `src/data/hardware.ts`
- Roadmap registry: `src/data/roadmap.ts`
- Shared header/footer and layout: `src/components/`, `src/layouts/`
- Theme and design tokens: `src/styles.css`; documentation theme: `src/starlight.css`
- Screenshots and icons: `public/assets/`
- Instructions for Codex and contributors: `AGENTS.md`

For a new hardware module: open a forum proposal when the forum is live; create a GitHub repository/issue for source work; add a registry entry with accurate status; add a documentation page with its revision and limitations; link a discussion and release only when real URLs exist.

The hardware page renders every module in one catalog. To add a photograph and
module website to an existing entry in `src/data/hardware.ts`, set `image`
(`src`, `alt`, `width`, `height`) and `page` (the module page URL). The card
then shows the photograph and links to the module page. Without them, it uses
the concept illustration and the `documentation` link. Update `status`
separately when supported by release evidence; adding a photo or link does not
mark a module as released.


## Public page structure

The homepage introduces the developer’s reason for building STORK immediately
below the app demo. Keep that account specific to the author; do not invent
flight experience or testimonials. The app page gives navigation and route
weather full sections, groups supporting airport and traffic information, and
keeps workbench diagnostics in an expandable section. Preserve feature anchors
when changing the layout so documentation and homepage links keep working.

Hardware stays in one catalog, with development states on individual cards.
Replace concept illustrations with photographs through the existing registry
as builds progress; a photograph does not change a module’s release status.

## Homepage demo

`src/components/HeroDemo.astro` displays the first video frame as an AVIF image
with a WebP fallback. It loads only the selected theme's silent MP4 in the
background after initial page resources load and the demo enters the viewport,
starts when it can play through, and retains the final frame without
looping. The light/dark selector and site theme select matching recordings.
Visitors can pause or replay; reduced-motion preferences disable automatic
playback. If playback fails, the static image remains available.

Brand components use the resized WebP in `src/assets/stork-brand.webp`; keep it
in sync with the original artwork when changing the logo. Roboto is served
locally from `src/assets/fonts/` as Latin and Latin Extended variable WOFF2 files
(weights 400–700), shared by the website and documentation. Its SIL Open Font
License is included in `src/assets/fonts/OFL.txt`. These source assets receive
content-hashed URLs during the Astro build.

Both layouts preload the Latin font and use Arial before the system fallback to
reduce text reflow while Roboto loads. Marketing pages and documentation share
the `starlight-theme` preference; an existing `stork-theme` choice is migrated
when no shared preference exists. Documentation's Auto option follows the
system theme across both layouts, including returning with browser history.

The homepage preloads the poster matching the saved or system color theme.
All stylesheets remain external cacheable files. The shared layout and homepage
hero styles are preloaded and applied before first paint. Other homepage sections
load with non-blocking print media, switching to screen styles on load, with a
`noscript` fallback. Catalog styles are loaded only on the other marketing pages.
Documentation keeps its separate Starlight stylesheets.
Brand images use responsive WebP sizes generated by Astro for the header and
footer, including high-density displays.

Recordings are in `public/assets/video/hero-{dark,light}.mp4`; matching first-frame
images are `public/assets/hero-poster-{dark,light}.{avif,webp}`. Keep all media at
360 × 640 to preserve the full interface without cropping. The footage uses the
real app with a simulated stationary position. Local recording tools and their
instructions live in `tools/video-demo/`.

## Documentation

Starlight renders guides at `/docs/<filename>/` with search, a table of contents,
and responsive navigation. The marketing pages and `/docs/` overview retain their
custom Astro layouts. Keep Markdown files in `src/content/docs/`; the loader adds
the `docs/` URL prefix. Include `title`, `description`, and `order` in frontmatter. Add each new guide
to the sidebar in `astro.config.mjs`. Starlight 0.37 is used for Astro 5 compatibility.

The roadmap is generated from `src/data/roadmap.ts` at the `STORK_ROADMAP`
marker in `src/content/docs/roadmap.md`. Hardware items inherit their status
and description from `src/data/hardware.ts`. Keep the editorial update date
in the roadmap data tied to actual changes, not builds. The
`STORK_HARDWARE_STATUS` marker in the hardware architecture guide adds catalog
statuses below module headings. Keep those headings aligned with catalog names.
The remark plugins preserve Starlight's table of contents and search indexing.

Starlight setup follows the [official configuration reference](https://starlight.astro.build/reference/configuration/).
Run `npm run build` to generate the static site and its Pagefind search index.

## Search and AI discovery

Marketing pages and documentation emit canonical URLs and Schema.org `WebSite`
and `WebPage` JSON-LD. The app page also describes STORK as a
`SoftwareApplication`, without implying a published binary, store listing,
price, rating or release version. Keep each page's description specific to its
visible content; structured data must describe the same facts.

`public/robots.txt` allows all crawlers, including search and model-training
crawlers, and points to the generated sitemap index. After deployment, verify
that hosting/CDN rules also allow the intended crawlers and that these resources
are served from the canonical domain configured in `astro.config.mjs`.

Documentation may set `reviewedAt: 'YYYY-MM-DD'` in frontmatter after an actual
source review. This date appears below the guide and as Schema.org
`lastReviewed`; it is not a build timestamp or a claim about release freshness.
Leave it unset when no review date is recorded. Do not generate
review dates or `dateModified` values from every build.

## Editorial status

The home page, app feature catalog and app feature guide were reviewed against the local STORK implementation and published `jobes/stork` documentation on 27 November 2026. Keep feature summaries tied to their source documentation, and distinguish implementation from binary release availability. Live weather, traffic and aeronautical data have connectivity and coverage limits.

This review does not establish hardware availability or certification, and is not a complete audit of the remaining site. Recheck hardware claims and distribution links before publication. Do not treat the current docs as a certified flight manual.

## Licensing

App and firmware: GPL-3.0-only; hardware source: CERN-OHL-W-2.0; authored docs: CC BY-SA 4.0. Logo and STORK name require separate brand guidelines. Website source code license must be selected before publishing the source repository.
