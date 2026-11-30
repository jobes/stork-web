---
title: 'Read flight instruments and set QNH'
description: 'Check speed sources, altitude, AGL, flight level, variometer and GPS diagnostics.'
order: 19
reviewedAt: '2026-11-29'
---

Check which source supplies each instrument before interpreting a reading. Device GPS provides position and groundspeed; IAS and barometric pressure need compatible external sensors and a [gateway connection](/docs/gateway-connection/).

## Check speed and its limits

1. Tap the speed widget to inspect **IAS** and **GS** and their availability. GS measures movement over the ground; IAS comes from a compatible airspeed sensor.
2. Open **Settings → Units and limits** and select speed units. Follow [Set instrument limits](/docs/instrument-limits/) to edit the selected aircraft's speed thresholds with slider handles or **Precise settings**, then reopen the editor to verify the retained values.
3. Return to the map and check the reading and source status. A missing reading is not zero. The speed dialog does not provide a separate TAS readout; profile TAS is a route-planning input.

## Check altitude and calibrate QNH

1. Tap the altitude widget. Read the active source: barometric, external GPS, device GPS or unavailable.
2. Inspect terrain elevation below the position. AGL needs both usable altitude and terrain data; download terrain for offline use.
3. If the active altitude source is **barometric**, review **Automatic QNH Calculation**. These controls require a compatible pressure sensor and are hidden when the active source is GPS. Automatic estimates use terrain on the ground and GPS and pressure observations in flight.
4. With a barometric source active, turn off automatic QNH for manual pressure entry, enter a valid **QNH Setting** and submit it with the keyboard's enter/done action. Check the saved pressure value and resulting altitude against the reference you intend to use. If GPS is the active source, skip this step; QNH does not calibrate GPS altitude.
5. In **Settings → Units and limits**, choose altitude and AGL units as needed. A flight-level display uses standard pressure rather than local QNH.

Forecast QNH/QFE are model estimates in weather details and are separate from this calibration. GPS altitude and terrain estimates have errors; AGL is not a terrain-clearance guarantee.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-altitude-details">
    <a class="docs-shot-light" href="/assets/docs/altitude-details-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/altitude-details-light.webp" alt="Altitude Details dialog with GPS DroneCAN as the altitude source and terrain elevation" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/altitude-details-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/altitude-details-dark.webp" alt="Altitude Details dialog with GPS DroneCAN as the altitude source and terrain elevation" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>GPS (DroneCAN) altitude source and terrain elevation at the simulated practice position.</figcaption>
  </figure>
</div>

## Read climb, sink and GPS quality

Tap the variometer widget to inspect climb or sink and source information. Barometric data is preferred; suitable GPS altitude and vertical-accuracy data can provide fallback. If neither source is usable, the reading is unavailable.

Tap the speed widget and read its GPS accuracy section to inspect source, satellite count and horizontal and vertical accuracy when reported. A live external DroneCAN fix takes priority; device GPS can take over when it expires if permissions and reception allow it. Check source-change warnings in [system status](/docs/system-status/).

## Configure the projected course line

In **Settings → Units and limits**, adjust the course-line segment count and segment duration. The line is displayed while the app considers the aircraft flying, using available position, heading and speed. It projects current motion rather than following future turns in your route.

If readings disappear, check location permissions, sensor power, gateway status and data freshness. Continue using the aircraft's required instruments independently.

## Continue with a related task

- [Monitor engine readings](/docs/engine-instruments/) — check connected sensor values and limits.
- [Investigate source warnings](/docs/system-status/) — distinguish missing data from limit violations.
- [Navigation concepts](/docs/navigation/) — compare IAS, GS and planning TAS.
