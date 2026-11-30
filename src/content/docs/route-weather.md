---
title: 'Plan with route forecasts'
description: 'Enable forecasts, set altitude and aircraft wind limits, and inspect passage-time weather warnings.'
order: 16
reviewedAt: '2026-11-29'
---

Inspect model forecasts at your aircraft and along a planned route. You need internet access and a selected aircraft profile; a route is optional for the aircraft-location forecast.

## Enable forecasts and set the aircraft

1. Open **Settings → Map** and enable **Flight forecast**. Turning it off removes forecast markers and disables wind-adjusted timing and weather warnings.
2. Open the pilot and aircraft header in the map menu, select the aircraft and edit its cruising TAS and default forecast altitude in **ft AMSL**.
3. Enter aircraft-appropriate **Dangerous wind** and **Dangerous surface gusts** limits if you want threshold warnings. Blank limits do not generate wind-threshold warnings. Wind applies at planned altitude; gusts apply at 10 m above ground.
4. If needed, choose **Wind speed unit** in **Settings → Units and limits**. It is independent of the aircraft speed unit.

## Inspect conditions at passage time

1. [Build a route](/docs/route-planning/) and choose **Planned departure** on the Route page.
2. Tap a waypoint's altitude chip in the Route list to use the aircraft default or set an override. Altitude changes between waypoint values are interpolated along a leg.
3. On the map, tap a waypoint or forecast sample and choose **Route point details** or **Forecast at this point**. Waypoint details also open from the route list.
4. Check passage date/time in UTC and planned altitude before reading wind and temperature. Inspect surface gusts, precipitation and low-cloud data where available.
5. Read the forecast download time and refresh status. Model QNH and QFE are estimates; QFE requires a known airport or terrain reference elevation. These values do not change your altimeter calibration settings.

Map arrows point where wind is blowing; detail values describe the direction it comes from. Gusts and precipitation refer to the displayed hourly interval, rather than an instantaneous observation.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-route-forecast-details">
    <a class="docs-shot-light" href="/assets/docs/route-forecast-details-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/route-forecast-details-light.webp" alt="Waypoint forecast with UTC passage time, planned altitude, wind and surface gust interval" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/route-forecast-details-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/route-forecast-details-dark.webp" alt="Waypoint forecast with UTC passage time, planned altitude, wind and surface gust interval" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Recorded example forecast at the planned passage time and altitude; not current weather.</figcaption>
  </figure>
  <figure class="docs-screenshot" id="docs-route-forecast-download">
    <a class="docs-shot-light" href="/assets/docs/route-forecast-download-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/route-forecast-download-light.webp" alt="Lower part of the waypoint forecast showing weather values, pressure estimates and forecast download time" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/route-forecast-download-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/route-forecast-download-dark.webp" alt="Lower part of the waypoint forecast showing weather values, pressure estimates and forecast download time" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Forecast download time and further details from the same example; not current weather.</figcaption>
  </figure>
</div>

## Review warnings and refresh

Open the route weather summary or the map status indicator when a weather warning appears. Review each affected point's passage time, altitude, forecast values and configured limit. Select an entry to open its details. Precipitation, fog, freezing precipitation, snow and thunderstorms can generate warnings independently of wind limits.

If **Forecast not up to date** appears, open its details and choose **Refresh forecast**. Previously fetched profiles may still cover the current plan during the same session. Profiles are held in memory and are fetched again after restarting the app; they are not an offline forecast download.

## If a forecast or ETA is unavailable

Check connectivity, model coverage, requested altitude, departure horizon and the fetched profile's time range. Forecasts use Open-Meteo's DWD ICON EU data. Missing values do not indicate good weather. The integration does not provide a complete visibility or cloud-ceiling assessment, and local terrain effects may be missed. Use a current aviation weather briefing for decisions.

## Continue with a related task

- [Adjust the route plan](/docs/route-planning/) — change departure, waypoint order or altitude.
- [View radar history](/docs/weather-radar/) — compare forecasts with recent precipitation imagery.
- [Check daylight](/docs/clock-daylight/) — inspect sunset and twilight times.
