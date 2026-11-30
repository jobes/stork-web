---
title: 'Read system status and alert history'
description: 'Inspect prioritized problems, distinguish missing data from limit warnings and review recorded alerts.'
order: 28
reviewedAt: '2026-11-29'
---

The status indicator sits immediately left of the map's GPS button. It combines GPS, map, telemetry, instrument, traffic and weather conditions. The display stays awake while the app is in use, but device power and process management still affect operation.

## Inspect an active condition

1. Tap the status indicator, including its quiet shield state, to open system status.
2. Read the condition, explanation and **Active since** time. The map badge shows the highest-priority condition; open the dialog to see other active problems too.
3. Inspect supporting values where supplied. For an instrument, distinguish an exceeded limit from **No data**. Temperature alerts can include recent trends.
4. Follow the relevant guide to resolve the condition, then check whether fresh data returns and the condition clears.

Red denotes critical conditions, amber warnings and blue informational conditions. A quiet indicator only means monitored conditions are clear; it does not establish that every external source is complete or that flight is safe.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-system-status-warning">
    <a class="docs-shot-light" href="/assets/docs/system-status-warning-light.svg" target="_blank" rel="noopener">
      <img src="/assets/docs/system-status-warning-light.svg" alt="System alert dialog explaining an oil-temperature upper-limit warning with Active since and Alert history" width="450" height="414" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/system-status-warning-dark.svg" target="_blank" rel="noopener">
      <img src="/assets/docs/system-status-warning-dark.svg" alt="System alert dialog explaining an oil-temperature upper-limit warning with Active since and Alert history" width="450" height="257" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>An upper-limit warning generated from synthetic telemetry. Example limits and times.</figcaption>
  </figure>
  <figure class="docs-screenshot" id="docs-system-status-missing">
    <a class="docs-shot-light" href="/assets/docs/system-status-missing-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/system-status-missing-light.webp" alt="Active alerts dialog with connection loss and missing instrument readings, explanations, Active since and Alert history" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/system-status-missing-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/system-status-missing-dark.webp" alt="Active alerts dialog with connection loss and missing instrument readings, explanations, Active since and Alert history" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Missing-data alerts after the local simulator stops. Example alert history and timestamps.</figcaption>
  </figure>
</div>

## Find the relevant check

- **Location or backup GPS:** check permissions, location services, reception and [instrument source information](/docs/flight-instruments/).
- **Aircraft link or stale telemetry:** check the [gateway](/docs/gateway-connection/) and [node diagnostics](/docs/instrument-management/).
- **Offline map or terrain:** check [download completion](/docs/offline-maps/) including metadata and terrain coverage.
- **Traffic:** check [source status and filters](/docs/traffic/).
- **Forecast refresh:** inspect [weather details and refresh controls](/docs/route-weather/).
- **Radar:** check [imagery and history timestamps](/docs/weather-radar/).
- **Airspace data:** check [activity coverage and validity](/docs/airports-airspaces/).

An internet-connection indicator reflects network interface availability; a captive portal can still prevent services from working.

## Review alert history

Open **Alert history** from the status dialog to inspect active and completed events for the current session. Review timing, duration and extreme readings where available. For alerts stored with a flight, open that record in **Flight Records**; an event without a recorded end is labelled accordingly.

For provider descriptions and attribution, open **Settings → Data sources** or the website's [Data sources & attribution](/docs/data-sources/). A provider attribution is separate from source health and does not prove the current data is fresh.

## Continue with a related task

- [Review a recorded flight](/docs/flight-recording/) — inspect its stored alert history.
- [Run the pre-flight app checklist](/docs/safety/) — complete your independent checks.
