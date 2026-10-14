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
- Hardware registry: `src/data/hardware.ts`
- Roadmap registry: `src/data/roadmap.ts`
- Shared header/footer and layout: `src/components/`, `src/layouts/`
- Theme and design tokens: `src/styles.css`; documentation theme: `src/starlight.css`
- Screenshots and icons: `public/assets/`
- Instructions for Codex and contributors: `AGENTS.md`

For a new hardware module: open a forum proposal when the forum is live; create a GitHub repository/issue for source work; add a registry entry with accurate status; add a documentation page with its revision and limitations; link a discussion and release only when real URLs exist.

## Documentation

Starlight renders guides at `/docs/<filename>/` with search, a table of contents,
and responsive navigation. The marketing pages and `/docs/` overview retain their
custom Astro layouts. Keep Markdown files in `src/content/docs/`; the loader adds
the `docs/` URL prefix. Include `title`, `description`, and `order` in frontmatter. Add each new guide
to the sidebar in `astro.config.mjs`. Starlight 0.37 is used for Astro 5 compatibility.

Starlight setup follows the [official configuration reference](https://starlight.astro.build/reference/configuration/).
Run `npm run build` to generate the static site and its Pagefind search index.

## Editorial status

This is a structural migration, **not** a completed technical accuracy audit. Existing marketing copy and documentation need review against the Android source and hardware development state before publishing. Do not treat the current docs as a certified flight manual.

## Licensing

App and firmware: GPL-3.0-only; hardware source: CERN-OHL-W-2.0; authored docs: CC BY-SA 4.0. Logo and STORK name require separate brand guidelines. Website source code license must be selected before publishing the source repository.
