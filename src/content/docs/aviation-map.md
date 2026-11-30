---
title: 'Aviation map'
description: 'Learn to browse the STORK aviation map, inspect airports and airspaces, follow your position and adjust map readability.'
order: 4
reviewedAt: '2026-11-29'
---

Use the aviation map to explore your flying area, locate airports and inspect airspace around your route. This guide covers the map itself; route planning and offline downloads are separate workflows.

## Before you start

- Open STORK on your phone or tablet.
- Have an internet connection, or map data already downloaded for the area you want to explore.
- To display your position, enable device location services and allow STORK to access location, or connect a compatible external GPS source.

You can browse the map without a GPS fix. An initial map centre is not proof that STORK has your aircraft's position.

## 1. Find your area

1. On the main map, drag with one finger to move around.
2. Pinch with two fingers to zoom in or out.
3. Zoom out for regional context, then zoom in to separate nearby airports, labels and airspace boundaries.

The map supports panning and zooming. Rotation and tilt gestures are disabled; follow mode controls map orientation and its configured tilt.

If you want to find a particular airport, use the **magnifying-glass button** at the upper left. See [search guide](/docs/map-search/) for the available search types and connection requirements.

## 2. Read the map

| What you see                  | What it provides                                                                             |
| ----------------------------- | -------------------------------------------------------------------------------------------- |
| Base map                      | Geographic context such as towns, roads, rivers and lakes.                                   |
| Airport symbols and labels    | Airport locations and available identifiers or names. Tap for more information.              |
| Airspace boundaries and fills | The extent of displayed airspaces. Open details to check classification and vertical limits. |
| Terrain relief and hillshade  | Visual terrain context where the required data is available.                                 |
| Your aircraft symbol          | Your reported position when a usable GPS fix is available.                                   |

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-aviation-map">
    <a class="docs-shot-light" href="/assets/docs/aviation-map-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/aviation-map-light.webp" alt="STORK aviation map around Prievidza with an airport label, airspace boundaries, map controls and flight widgets" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/aviation-map-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/aviation-map-dark.webp" alt="STORK aviation map around Prievidza with an airport label, airspace boundaries, map controls and flight widgets" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Public practice area around LZPE with simulated position. Non-operational example; recorded map data.</figcaption>
  </figure>
</div>

Several airspaces may overlap at the same location. A coloured area alone does not tell you whether you can enter it. Check the selected airspace's limits, activity information and current official briefing sources. Terrain shading is a visual aid, not a terrain-clearance assessment.

## 3. Inspect an airport or airspace

1. Tap an airport symbol or a location inside an airspace.
2. In the list at the bottom of the screen, select the airport or airspace you want to inspect. The list can contain several items where features overlap.
3. Review the available details:
   - **Airport:** name, elevation, runway information, frequencies and published characteristics.
   - **Airspace:** name, class, type and lower and upper limits, plus activity information where available.
4. Close the details view to return to the map.

Details depend on source completeness and available downloaded or online data. Live airspace activity sources cover Slovakia and Czechia; activity elsewhere may be unknown. See [airport and airspace guide](/docs/airports-airspaces/).

## 4. Return to your position

Use the **GPS button at the upper right**. Its action depends on the current state:

| Button state or label       | What to do                                                                                                |
| --------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Enable GPS**              | Tap and grant location permission when requested.                                                         |
| **Waiting for GPS…**        | Wait for a usable position fix. Check location services and reception if it persists.                     |
| **Follow location**         | Tap to centre the map on your aircraft and follow its movement.                                           |
| **Stop following location** | Tap to return to a north-up overview that you can browse. This stops camera following, not GPS reception. |

In follow mode, dragging or zooming temporarily pauses camera tracking. After about five seconds without interaction, the map returns to your aircraft. Switch out of follow mode to browse an area without this automatic return.

## 5. Make the map easier to read

1. Open the **menu button** at the upper left.
2. Select **Settings**, then **Map**.
3. Adjust **Map Font Size** for map labels. **Control Size** separately changes the shared scale of map controls and instrument widgets.
4. If needed, adjust **Map Overview Zoom**, **Map Follow Zoom** or **Follow map tilt (°)**. **Map Default Zoom** controls the initial view.
5. Return to the map and check the result.

A steeper follow-mode tilt shows more of the area ahead but requires more processing power. Reduce it if map movement becomes uneven.

## If something looks wrong

| Problem                          | What to check                                                                                                      |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Map areas or details are missing | Check the connection and whether the required area and layers were downloaded. Zooming cannot supply missing data. |
| No aircraft position appears     | Check location permission, device location services and GPS reception, or the external GPS connection.             |
| The map keeps moving back        | Follow mode resumes after a short pause. Select **Stop following location** to browse freely.                      |
| Labels are difficult to read     | Zoom in or adjust **Settings → Map → Map Font Size**.                                                              |
| A status badge needs attention   | Tap the status indicator immediately left of the GPS button to read the explanation.                               |

## Related guidance

- [Navigation concepts](/docs/navigation/) — position, camera following, route progress and timing sources.
- [All map and search features](/docs/features/#maps-and-search).
- [Data sources & attribution](/docs/data-sources/) — OpenStreetMap/Protomaps, openAIP and Mapterhorn.
- [Safety & limitations](/docs/safety/).
