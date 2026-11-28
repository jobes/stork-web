# STORK Website (Astro + Starlight)

Static website for [STORK](https://stork-nav.app). Migrated from the approved HTML/CSS visual prototype to Astro while preserving its appearance.

## Quick start

```bash
npm install
npm run dev
```

Visit http://localhost:4321. Production build: `npm run build`; upload the generated `dist/` directory to a static web host.

## Formatting

Run `npm run format` to format source files, configuration, and documentation.
Run `npm run format:check` to check formatting without changing files.
Generated output, dependencies, and the npm lockfile are excluded.

## Content workflow

- Public pages: `src/pages/`
- Documentation: `src/content/docs/*.md` (Starlight content collection)
- App feature catalog: `src/data/app-features.ts` (implementation summaries and source documentation links)
- Hardware registry: `src/data/hardware.ts`
- Roadmap registry: `src/data/roadmap.ts`
- Shared header/footer and layout: `src/components/`, `src/layouts/`
- Theme and design tokens: `src/styles.css`; documentation theme: `src/starlight.css`
- Screenshots and icons: `public/assets/`
- Instructions for Codex and contributors: `AGENTS.md`

For a new hardware module: open a forum proposal when the forum is live; create a GitHub repository/issue for source work; add a registry entry with accurate status; add a documentation page with its revision and limitations; link a discussion and release only when real URLs exist.

## Homepage demo

`src/components/HeroDemo.astro` displays the first video frame as an AVIF image
with a WebP fallback. It loads only the selected theme's silent MP4 in the
background, starts when it can play through, and retains the final frame without
looping. The light/dark selector and site theme select matching recordings.
Visitors can pause or replay; reduced-motion preferences disable automatic
playback. If playback fails, the static image remains available.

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

Starlight setup follows the [official configuration reference](https://starlight.astro.build/reference/configuration/).
Run `npm run build` to generate the static site and its Pagefind search index.

## Editorial status

The home page, app feature catalog and app feature guide were reviewed against the local STORK implementation and published `jobes/stork` documentation on 27 November 2026. Keep feature summaries tied to their source documentation, and distinguish implementation from binary release availability. Live weather, traffic and aeronautical data have connectivity and coverage limits.

This review does not establish hardware availability or certification, and is not a complete audit of the remaining site. Recheck hardware claims and distribution links before publication. Do not treat the current docs as a certified flight manual.

## Licensing

App and firmware: GPL-3.0-only; hardware source: CERN-OHL-W-2.0; authored docs: CC BY-SA 4.0. Logo and STORK name require separate brand guidelines. Website source code license must be selected before publishing the source repository.
