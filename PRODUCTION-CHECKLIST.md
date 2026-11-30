# STORK production checklist

Use this checklist for the first public deployment to **https://stork-nav.app**
and repeat the affected checks after later releases. Record the deployment
identifier, review date, reviewer and report links alongside the completed copy.
Unchecked items are pending production verification, even when local checks pass.

## Before deployment

- [ ] Finish the review of all 36 content pages listed below. Update the list if
      pages are added, removed or intentionally excluded from indexing.
- [ ] Confirm `site` in `astro.config.mjs`, canonical URLs, structured data and
      `public/robots.txt` all use `https://stork-nav.app`.
- [ ] Run `npm run check`, `npm run format:check` and `npm run build` on the final
      source. Investigate failures and unexpected build warnings.
- [ ] Review the generated build using `npm run preview`, including the homepage,
      app page and documentation. Use the production build for Lighthouse.
- [ ] Deploy the complete `dist/` output, including `_astro/`, Pagefind search
      files, fonts, images, videos, `404.html`, robots.txt and both sitemap files.
- [ ] Keep a known working deployment available for rollback. Publish HTML and
      its assets together so visitors do not receive references to missing files.
- [ ] Confirm deployment excludes source secrets, environment files, credentials,
      development tools and unrelated local files.

## Domain and HTTP responses

Check actual responses from outside the development machine. Search engines use
HTTP responses when deciding whether pages can be crawled and indexed.
[Google HTTP status guidance](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes)

- [ ] DNS points to the intended host. Test any published IPv4 and IPv6 records.
- [ ] HTTPS has a valid certificate, a working renewal process and no mixed
      content or certificate errors.
- [ ] HTTP redirects permanently to the intended HTTPS URL. If `www` is supported,
      its certificate and redirect to the non-www canonical host also work.
- [ ] All 36 canonical content URLs return `200` with the intended new content,
      including when opened directly or refreshed on a nested documentation URL.
- [ ] Trailing slash variants such as `/app` resolve consistently to `/app/`.
      Avoid duplicate indexable `/index.html` URLs and redirect loops or chains.
- [ ] `/roadmap/` returns a server-level `301` or `308` to `/docs/roadmap/`.
      Confirm the hosting rule: Astro's generated HTML redirect alone is not an
      HTTP permanent redirect.
- [ ] A made-up URL such as `/missing-page-production-check/` returns an actual
      `404` with the STORK error page and usable navigation. Missing assets also
      return `404`, rather than an HTML homepage with a `200` status.
- [ ] HTML, CSS, JavaScript, WOFF2, AVIF, WebP, MP4, XML and robots.txt have suitable
      content types. No critical request returns `403`, `429` or `5xx` unexpectedly.

## Crawling and indexability

Production pages must be publicly accessible and indexable. Keep development or
preview environments out of the search index; robots.txt is not access control.
Review both HTML directives and HTTP headers.
[Google robots directives](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

- [ ] Public pages have no leftover password screen, maintenance page, bot
      challenge or staging access restriction.
- [ ] No unintended `noindex`, `nofollow`, `nosnippet` or restrictive snippet
      limits appear in page metadata or `X-Robots-Tag` headers.
- [ ] `https://stork-nav.app/robots.txt` returns `200` as plain text and contains
      the intended `User-agent: *`, `Allow: /` and sitemap declaration.
- [ ] Robots rules allow required page, CSS, JavaScript and image resources.
      CDN or firewall rules do not independently block intended crawlers.
- [ ] Preview hostnames have intentional indexing restrictions; these settings
      have not carried over to the public canonical host.
- [ ] The mobile page contains the same meaningful content and metadata as the
      desktop page. Important text and links are present in delivered HTML.

## Canonical URLs and sitemaps

Use consistent canonical URLs across page metadata, internal links and sitemaps.
[Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

- [ ] Every content page has exactly one absolute, self-referencing canonical URL
      in its HTML head, using HTTPS, the correct host and the trailing slash.
- [ ] Canonicals never point to localhost, a preview host, a redirect or a missing
      page. Tracking queries and fragments are absent from the canonical URL.
- [ ] Navigation, footer, documentation sidebar and editorial links use the
      canonical destinations and do not need avoidable redirects.
- [ ] `https://stork-nav.app/sitemap-index.xml` returns `200` and valid XML,
      referencing `https://stork-nav.app/sitemap-0.xml`.
- [ ] `https://stork-nav.app/sitemap-0.xml` returns `200` and contains the 36
      intended canonical content URLs exactly once. It excludes `/404/`, the
      `/roadmap/` redirect, preview URLs and any intentionally non-indexable page.
- [ ] Every sitemap URL returns `200` and agrees with the page canonical.
      Verify the served files, not just the copies in `dist/`.
- [ ] If `lastmod` is added later, it reflects a real significant content change,
      not every build or deployment. Sitemap submission does not guarantee
      indexing. [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## Page titles and search presentation

- [ ] Each page has a unique, descriptive `<title>` consistent with its subject,
      visible main heading and STORK identity. Check meaningful wording and how
      it displays instead of enforcing an arbitrary character count.
      [Google title guidance](https://developers.google.com/search/docs/appearance/title-link)
- [ ] Each page has a useful, unique meta description summarizing its actual
      content. No placeholders or generic descriptions remain. Search engines
      may choose a different snippet.
      [Google snippet guidance](https://developers.google.com/search/docs/appearance/snippet)
- [ ] Each content page has one clear main heading and a logical heading order,
      English copy and `lang="en"`.
- [ ] Open Graph title, description and URL reflect the correct page. Check the
      favicon and a real shared-link preview; if a social image is added, verify
      its public URL, size, content and usage rights.
- [ ] Meaningful images have suitable alternative text and explicit dimensions.
      Decorative images do not repeat nearby text to screen readers.
- [ ] Links have descriptive labels and reach the promised content. Check
      external project, provider and license links for errors or changed targets.
- [ ] No orphan content page is reachable only through the sitemap. All intended
      pages have relevant internal links.

## Structured data and AI access

Markup must agree with visible content. Schema.org validation and eligibility for
a particular Google rich result are separate checks.
[Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

- [ ] Parse JSON-LD from the public HTML and check it with the
      [Schema.org validator](https://validator.schema.org/). `WebSite` and
      `WebPage` identifiers and URLs use the production domain consistently.
- [ ] `/app/` describes STORK as `SoftwareApplication` with its source
      identity. Leave platform metadata unspecified until release support is
      documented. No invented offers, reviews, ratings, download URL,
      release version or certification is added to satisfy a validator.
- [ ] Use the [Rich Results Test](https://search.google.com/test/rich-results)
      for supported result types, if pursued. Classify warnings against the
      intended result type; do not assume every valid schema earns a rich result.
- [ ] Review dates appear only where a source review is documented. Visible
      `reviewedAt` and JSON-LD `lastReviewed` agree; do not publish a fabricated
      author, update date or review date.
- [ ] Verify the selected policy: **search and model-training crawlers are both
      allowed**. Test actual access through the CDN, not only a spoofed user-agent
      string. For crawler identification, use providers' published verification
      information. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots)
- [ ] Check that an assistant can extract the project identity, setup guidance,
      limitations and development status from the HTML without playing a video
      or operating interactive controls. A good automated agent score alone
      does not demonstrate indexing or citation by AI services.

## Review all 36 content pages

For each page, review factual accuracy and availability claims; spelling and
readability; all links and images; mobile and desktop layouts in both themes;
keyboard access; and the title, description, canonical and structured data in
the public HTML. Check the box only after the page passes that complete review.

- [ ] `/` — project introduction, demo and feature summaries.
- [ ] `/app/` — implemented capabilities, connection requirements and limitations.
- [ ] `/hardware/` — development status, design intentions and release claims.
- [ ] `/downloads/` — actual distribution and design-file availability.
- [ ] `/docs/` — guide descriptions and complete navigation.
- [ ] `/docs/getting-started/` — usable setup instructions and distribution status.
- [ ] `/docs/navigation/` — navigation behavior, offline scope and data freshness.
- [ ] `/docs/features/` — capability guides, requirements and review date.
- [ ] `/docs/data-sources/` — providers, attribution, scope and review date.
- [ ] `/docs/traffic/` — inputs, coverage and collision-awareness limitations.
- [ ] `/docs/hardware-architecture/` — proposed architecture and unpublished files.
- [ ] `/docs/licensing/` — software, firmware, hardware, documentation and brand
      policies, with planned terms distinguished from existing releases.
- [ ] `/docs/safety/` — clear limitations and pilot responsibilities.
- [ ] `/docs/contributing/` — working contribution paths and community status.
- [ ] `/docs/roadmap/` — implemented, in-development and planned items separated.

- [ ] `/docs/airports-airspaces/` — Inspect airports and airspace activity.
- [ ] `/docs/aviation-map/` — Aviation map.
- [ ] `/docs/clock-daylight/` — Use the clock and daylight information.
- [ ] `/docs/display-layout/` — Customize appearance, units and widget layout.
- [ ] `/docs/engine-instruments/` — Monitor engine readings and limits.
- [ ] `/docs/firmware-updates/` — Update firmware on a compatible instrument.
- [ ] `/docs/flight-instruments/` — Read flight instruments and set QNH.
- [ ] `/docs/flight-recording/` — Record, review and export flights.
- [ ] `/docs/gateway-connection/` — Connect a DroneCAN gateway.
- [ ] `/docs/glossary/` — Terms used in these guides.
- [ ] `/docs/instrument-limits/` — Set instrument limits.
- [ ] `/docs/instrument-management/` — Inspect and configure DroneCAN instruments.
- [ ] `/docs/map-search/` — Search airports and places.
- [ ] `/docs/offline-maps/` — Download and manage offline maps.
- [ ] `/docs/profiles/` — Manage pilot and aircraft profiles.
- [ ] `/docs/route-planning/` — Build and follow a route.
- [ ] `/docs/route-weather/` — Plan with route forecasts.
- [ ] `/docs/saved-places/` — Save and manage favourite places.
- [ ] `/docs/system-status/` — Read system status and alert history.
- [ ] `/docs/vhf-radio/` — Control a compatible VHF radio.
- [ ] `/docs/weather-radar/` — View precipitation radar history.

- [ ] Confirm Android feature claims against `jobes/stork`, and hardware release,
      certification and design-file claims against published project evidence.
- [ ] Inspect screenshots and recordings for personal data and verify attribution
      and third-party asset licenses. Keep source availability separate from a
      published binary, store release or commercially available hardware.

## Performance and delivery

- [ ] Run mobile and desktop Lighthouse on the **public production URLs** for
      the homepage, `/app/` and representative documentation pages. Save URLs,
      date, test conditions and reports; investigate regressions from the local
      baseline rather than demanding identical scores on every run.
- [ ] Check cold-cache loading over a slower connection and a repeat visit.
      Text and layout remain usable while fonts, images and deferred CSS load.
- [ ] Critical shared and hero CSS remain external, preloaded and reused without
      duplicate downloads. Deferred homepage CSS applies correctly; its
      `noscript` fallback works. No unstyled flash or visible layout jump occurs.
- [ ] Fonts load from the site, responsive logo images are appropriately sized,
      and the active theme's poster preload is reused by its image.
- [ ] Hidden/offscreen and reduced-motion demos do not trigger unwanted video
      loading. Play, pause, replay and theme switching work; failed playback
      retains a useful poster. MP4 requests support byte ranges where needed.
- [ ] HTML, CSS, JavaScript and XML use Brotli or gzip when negotiated. Avoid
      unnecessary recompression of already compressed media.
- [ ] Content-hashed assets have long-lived caching; HTML, robots.txt and sitemaps
      can refresh or revalidate promptly. Test a deployment update for stale
      HTML or missing old assets and verify cache purging works.
- [ ] Once sufficient field data exists, review mobile and desktop Core Web
      Vitals at the 75th percentile: LCP at most 2.5 s, INP at most 200 ms and CLS
      at most 0.1. Lab scores alone do not establish these field results.
      [Core Web Vitals guidance](https://web.dev/articles/vitals)

## Accessibility and browser behavior

- [ ] Test narrow phones, landscape, tablets and desktop; verify no unintended
      horizontal page scrolling, clipped text or overlapping sticky headers.
- [ ] Check light and dark themes, saved and system preferences, zoom and larger
      text. Text, controls, focus indicators and diagrams remain legible.
- [ ] Complete navigation using only the keyboard: skip link, focus order,
      visible focus, mobile-menu focus containment, Escape and focus return.
- [ ] Spot-check a screen reader for landmarks, headings, link/button names,
      theme controls and announced expanded/pressed states. Automated scores
      are supplemented by manual testing.
- [ ] Verify documentation search, sidebar, table of contents, anchor navigation
      and back/forward navigation, including direct links to sections.
- [ ] Test reduced motion and essential content with JavaScript disabled.
- [ ] Check current Chrome, Firefox, Safari/iOS and Android browsing behavior,
      especially dialog navigation, deferred styles and video playback.
- [ ] Browser console and Network panel show no unexplained script errors,
      blocked resources, failed preloads or content-security-policy violations.
      If security headers are introduced, validate existing theme scripts and
      stylesheet load handlers under the deployed policy.
- [ ] If analytics or other third-party services are added, verify their privacy
      disclosures, configuration and any applicable consent requirements before
      enabling them. Confirm no personal flight data is collected unintentionally.

## Search tools and follow-up after deployment

Use search tools to check real crawling and indexation, rather than treating
Lighthouse SEO 100 as proof that pages have been indexed.
[Search Console guidance](https://developers.google.com/search/docs/monitor-debug/search-console-start)

- [ ] Verify ownership of the canonical domain in Google Search Console and
      Bing Webmaster Tools; preserve verification records across deployments.
- [ ] Submit `https://stork-nav.app/sitemap-index.xml` and confirm it is fetched
      successfully. Review discovered URLs and sitemap parsing errors.
- [ ] Use Search Console URL Inspection and its live test for the homepage,
      `/app/` and documentation. Check crawl access, rendered content, indexability
      and the declared canonical; after processing, inspect Google's selected
      canonical. Request indexing of key pages where appropriate.
- [ ] Monitor indexing exclusions, soft 404s, duplicate/canonical conflicts,
      crawl failures, security issues and manual actions. Investigate important
      missing pages; indexing all 36 immediately is not a launch requirement.
- [ ] Review uptime, certificate renewal, error logs and crawler access after
      launch. Check broken links and indexing reports again over the following
      days and weeks; watch search impressions, clicks and real-user performance.
- [ ] Record an owner for unresolved issues and a rollback decision if public
      pages become inaccessible, content is wrong or production assets break.

## Accepted hosting limitations — 28 November 2026

The following findings from the production review are accepted as non-blocking
hosting limitations for this release. The maintainer reports no access to the
required hosting/proxy settings. The affected checklist items remain unchecked;
this acceptance does not mean those checks passed.

1. **Canonical host mismatch:** the hosting proxy redirects
   `https://stork-nav.app/` and all 15 content URLs to `https://www.stork-nav.app/`,
   while canonical URLs, sitemaps and JSON-LD declare the non-www host. This adds
   redirects and leaves conflicting canonical signals. Follow-up requires
   hosting-provider access or support to align the redirects with the declared
   host. Do not enable the commented www-to-apex rule in `public/.htaccess`
   while the proxy still redirects in the opposite direction; that would create
   a redirect loop.
2. **Stale cached redirect:** `https://www.stork-nav.app/app` returned a cached
   `301` to `http://www.stork-nav.app/app/`, followed by a redirect back to HTTPS.
   The response had `X-Aruba-Cache: HIT`; the same path with a new query parameter
   returned an HTTPS destination with `X-Aruba-Cache: MISS`. This indicates a
   stale proxy-cache entry rather than a failure of the current normalization
   rule. Follow-up is to recheck after cache expiry, or ask the provider to purge
   the cached redirect if it persists. Expiry and resolution have not been
   verified.

Follow-up coordination rests with the maintainer; changes to the proxy settings
or cache require hosting access or provider support. These exceptions cover only
the two findings above, not the other pending production checks.

## Release record

| Item                                  | Record |
| ------------------------------------- | ------ |
| Deployment identifier                 |        |
| Public verification date and reviewer |        |
| Lighthouse and accessibility reports  |        |
| Sitemap and URL Inspection results    |        |
| Open issues and owners                |        |
| Rollback deployment                   |        |

Mark the release verified after the required launch checks pass and any remaining
items have an explicit owner. Continue indexing and field-performance follow-up
after launch; neither can be guaranteed by a local build.
