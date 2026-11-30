---
title: 'View precipitation radar history'
description: 'Read recent radar imagery, animate precipitation history and check image timestamps.'
order: 17
reviewedAt: '2026-11-29'
---

Use the map's RainViewer layer for recent precipitation imagery. Internet access and provider coverage are required; offline map downloads do not contain radar history.

## View and animate radar

1. Open the map online and browse the area you want to inspect.
2. Check the precipitation overlay where imagery is available.
3. Open the map menu and inspect **Latest image**, including its UTC timestamp.
4. Select **Play precipitation history**. Allow the history to load, then inspect the map's displayed playback time as frames advance through approximately the preceding hour.
5. Compare the frame timestamps before drawing conclusions about movement. Historical frames are observations from earlier times, not a prediction of future precipitation.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-weather-radar-playback">
    <a class="docs-shot-light" href="/assets/docs/weather-radar-playback-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/weather-radar-playback-light.webp" alt="Map during precipitation-history playback with a visible UTC frame timestamp" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/weather-radar-playback-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/weather-radar-playback-dark.webp" alt="Map during precipitation-history playback with a visible UTC frame timestamp" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Recorded radar-history example over a public practice area; the UTC frame time is historical, not current weather.</figcaption>
  </figure>
</div>

## If imagery cannot load

Open the [system status indicator](/docs/system-status/) for the error explanation. **Precipitation radar unavailable** means the current layer could not load and is hidden. **Precipitation history unavailable** means playback failed; the latest image may still be visible. Check internet access and retry from the map menu.

Radar is separate from [route forecasts](/docs/route-weather/). A clear or missing radar image does not establish the absence of cloud, turbulence or other weather hazards.

## Continue with a related task

- [Inspect route forecasts](/docs/route-weather/) — check passage-time conditions.
- [Read system status](/docs/system-status/) — investigate missing radar data.
