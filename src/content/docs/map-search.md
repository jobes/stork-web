---
title: 'Search airports and places'
description: 'Find airports, saved places and municipalities, then focus the map or add a route point.'
order: 12
reviewedAt: '2026-11-29'
---

Use search when you know a name or airport code instead of browsing to a location.

## Find a result

1. Open the map and tap the **magnifying-glass button** at the upper left.
2. Enter an airport ICAO code, airport name, saved-place name, town or village. Supported names can be matched without typing their exact accents.
3. Wait for the grouped results. Airports and saved places can appear before the online municipality lookup finishes.
4. Select the intended result, checking its name and location where similar names appear.
5. Choose **Show on map** to focus the result, or **Add point to navigation** to append it directly to your route.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-map-search-results">
    <a class="docs-shot-light" href="/assets/docs/map-search-results-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/map-search-results-light.webp" alt="Search results grouped into Airports, Favourites and Towns and villages" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/map-search-results-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/map-search-results-dark.webp" alt="Search results grouped into Airports, Favourites and Towns and villages" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>A public airport and a synthetic favourite in grouped search results.</figcaption>
  </figure>
  <figure class="docs-screenshot" id="docs-map-search-actions">
    <a class="docs-shot-light" href="/assets/docs/map-search-actions-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/map-search-actions-light.webp" alt="Selected airport search result offering Show on map and Add point to navigation" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/map-search-actions-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/map-search-actions-dark.webp" alt="Selected airport search result offering Show on map and Add point to navigation" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Actions for the public LZPE airport search result. Non-operational example.</figcaption>
  </figure>
</div>

## Understand the connection requirements

Airport searches use local records first, with online lookup when local records are absent. Saved-place search uses locally stored favourites and works offline. Town and village search uses Photon and requires internet access.

For offline airport searches, [download the area](/docs/offline-maps/) including metadata beforehand. Use [saved places](/docs/saved-places/) for your own named locations.

## If there are no results

Check spelling, try the ICAO code or a shorter name, and inspect whether the result group reports a loading or connection error. Restore internet access for municipality lookup or missing airport records. An empty online group does not mean your local favourites were lost.

## Continue with a related task

- [Build and follow a route](/docs/route-planning/) — organize the points you found.
- [Save favourite places](/docs/saved-places/) — keep a custom point for later.
