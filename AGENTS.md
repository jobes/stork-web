# STORK website — contributor and Codex instructions

- This is the English-only official website for STORK, an open-source Android aviation navigation project and an evolving open-hardware ecosystem.
- Preserve the established light/dark visual design and mobile responsiveness unless explicitly asked to redesign.
- All public copy must be in English. Never invent shipped features, availability, certification, integrations, specifications, releases, or booking/download links.
- Confirm Android features against https://github.com/jobes/stork before stating they are implemented. Label uncertainty and planned work explicitly.
- Verify hardware release status, certification, and design-file availability against published sources before making claims.
- Firmware: GPL-3.0-only; hardware design files: CERN-OHL-W-2.0; authored documentation: CC BY-SA 4.0; brand/logo governed separately. Verify third-party licenses.
- Keep technical documentation in `src/content/docs/*.md` with frontmatter. Use `src/data/hardware.ts` and `src/data/roadmap.ts` as structured sources of truth when extending the catalog.
- Inspect screenshots for personal data before publishing them.
- GitHub is the source of code/designs; documentation is the source of verified guidance.
- Verify service availability and destination URLs before publishing forum, store, or download links.
- Before completing a change run `npm run build`; check relevant links, mobile layout, light/dark modes.
- Prefer small, reviewable diffs and update docs when adding features.
- Keep `.astro` files readable and consistently formatted: use proper indentation, separate frontmatter from markup, and put nested elements on separate lines. Do not compress entire pages into a single line.
