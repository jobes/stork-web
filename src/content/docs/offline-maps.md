---
title: 'Download and manage offline maps'
description: 'Select download areas, check map and metadata progress, and verify offline coverage.'
order: 11
reviewedAt: '2026-11-29'
---

Prepare the area you intend to use before leaving internet coverage. Downloads include base maps, aviation layers, terrain and airport and airspace metadata.

## Before you start

Use the Android app with internet access and enough free device storage. Offline downloads are not available in the web build.

## Download your area

1. Open the map menu and choose **Offline maps**.
2. Pan and zoom to your flying area, then choose **Select area** or **Add area**.
3. Drag across the map to draw a rectangular region. Include the route and any alternate areas you want available.
4. Repeat to add other rectangles. To adjust an existing region, leave drawing mode, select it and drag its body or corner handles.
5. Select **Download maps**. Watch both tile progress and metadata progress; tiles alone do not establish that airport details have finished downloading.
6. Wait for **Ready to use offline**. Check the download date and reported size.
7. On the ground, disable internet access temporarily, return to the main map and inspect the intended route at useful zoom levels. Open airport and airspace details to check that they are available too.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-offline-area-selection">
    <a class="docs-shot-light" href="/assets/docs/offline-area-selection-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/offline-area-selection-light.webp" alt="Offline maps page with a selected rectangle, corner resize handles and Download Maps" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/offline-area-selection-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/offline-area-selection-dark.webp" alt="Offline maps page with a selected rectangle, corner resize handles and Download Maps" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Selected public practice area before downloading. This screen does not show a completed download.</figcaption>
  </figure>
</div>

## Change or remove downloads

Use **Cancel download** to stop an in-progress transfer. After changing the selected areas, check their download status and run **Download maps** again when required. Use **Delete area** for a selected rectangle or **Delete all** to clear the offline selection and data; read the confirmation before deleting.

Local tiles are used first; missing tiles can be fetched while online. Seeing a complete map with internet enabled does not prove the area is fully downloaded.

## If data is missing

Restore internet access, check the selected rectangles and download status, then retry the download. Check storage if a download fails. If an airport symbol appears but details do not, check metadata completion as well as tile completion.

Offline maps do not include live traffic, airspace activity updates, forecasts or radar. Those services retain their own connectivity requirements.

## Continue with a related task

- [Build a route](/docs/route-planning/) — use the downloaded area for waypoint planning.
- [Search airports and places](/docs/map-search/) — check local airport lookup.
- [Check data freshness](/docs/data-sources/) — understand what remains dependent on live services.
