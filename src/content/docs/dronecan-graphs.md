---
title: 'Plot received DroneCAN telemetry'
description: 'Compare received numeric fields with independent ranges, live following and bounded session history.'
order: 30
reviewedAt: '2026-12-10'
---

Open **Settings → Instruments and connection → Open DroneCAN tools → Graphs**. Graphs observes received numeric broadcast fields without changing the flight telemetry pipeline or requesting data from nodes.

## Add and compare series

1. Select a received message, checking its source node and ECU, tank or radio instance.
2. Select a numeric parameter and choose **Add to graph**. Capture starts when the series is added.
3. Tap a series card to show its colored Y axis. Each series has its own range, minimum, maximum and unit, so RPM and temperature can share a plot without sharing misleading units.
4. Use the color control or choose an automatic/manual Y range. Manual bounds must be finite with minimum below maximum. Remove a series with its close control.

<div class="docs-screenshots">
  <figure class="docs-screenshot">
    <a class="docs-shot-light" href="/assets/dronecan/graphs-light.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/graphs-light.webp" alt="DroneCAN graph with simulated engine RPM and cylinder temperature curves and independent series ranges" width="1280" height="800" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/dronecan/graphs-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/graphs-dark.webp" alt="DroneCAN graph with simulated engine RPM and cylinder temperature curves and independent series ranges" width="1280" height="800" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Rendered app interface · Simulated data. Deterministic received RPM and CHT curves.</figcaption>
  </figure>
</div>

## Explore time

Drag horizontally and pinch to zoom. Linux also supports the mouse wheel and zoom buttons. A manual Y range allows vertical dragging and pinching for the selected series.

Navigating pauses following the live edge. **Live** or **Reset view** returns to the latest 30 seconds. **Pause view** freezes the displayed time window while capture continues. Time windows range from one second to ten minutes.

The X axis is local receive time. Missing/unavailable values, NaN, infinity and connection changes break the line rather than becoming zero. Sources with different node or instance IDs remain separate. Auto Y uses values in the visible window.

## Supported data and retention

Supported broadcasts include EngineRPM, complete engine Status with per-cylinder fields, indicated airspeed, fuel tank status, static pressure, NodeStatus, GNSS Fix2 and radio FastStatus/FullStatus. Service requests/responses are excluded. Unsupported or malformed broadcasts are ignored. Temperatures are displayed in °C.

Series and history survive tab/route changes for the app session. History is memory-only, limited to **ten minutes and 6000 samples per series**, **12 series** and **128 discovered sources**. The display refreshes at up to 5 Hz while samples are retained at receive rate within these bounds. This is diagnostic session history, not a saved [flight record](/docs/flight-recording/).

[Generator](/docs/dronecan-generator/) traffic appears only if it is received back from the CAN network. For service traffic, unknown message types and original payload bytes, use [Messages](/docs/dronecan-messages/).

## Implementation reference

This guide describes [the source implementation](https://github.com/jobes/stork/blob/cbbcdf6ff1eae63585da5b543705317424ff25df/documentation/features/dronecan-graphs.md) at commit `cbbcdf6`. Implemented in source does not imply a published app package; check [Downloads & source code](/downloads/).
