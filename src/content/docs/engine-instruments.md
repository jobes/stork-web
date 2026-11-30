---
title: 'Monitor engine readings and limits'
description: 'Read RPM, oil, cylinder temperatures and fuel quantity with aircraft-specific thresholds.'
order: 20
reviewedAt: '2026-11-29'
---

Use compatible external sensors and a working [DroneCAN gateway](/docs/gateway-connection/). Available gauges depend on the telemetry actually reported; app support does not establish hardware availability or certification.

## Set the aircraft and units

1. Select the correct [aircraft profile](/docs/profiles/).
2. Open **Settings → Units and limits** and choose temperature and oil-pressure units.
3. Follow [Set instrument limits](/docs/instrument-limits/) to choose the range, drag threshold handles or enter values with **Precise settings**. Use the aircraft and engine documentation to choose values.
4. Return to the map and check that expected readings appear after the sensors report.

Limits are saved per aircraft. Switching aircraft can change thresholds; switching pilots does not change the selected aircraft's limits.

## Read the gauges

- **RPM:** reported engine speed, including compatible STORK fast-RPM messages.
- **Oil:** separate temperature and pressure readings.
- **CHT and EGT:** values for reported cylinders or channels. Check which cylinder or channel is highlighted before comparing temperatures.
- **Fuel:** reported percentage and, when supplied, remaining volume in litres. Fuel quantity does not measure fuel consumption.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-engine-instruments-warning">
    <a class="docs-shot-light" href="/assets/docs/engine-instruments-warning-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/engine-instruments-warning-light.webp" alt="Map with synthetic RPM, oil, CHT, EGT and fuel readings and a highlighted oil-temperature warning" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/engine-instruments-warning-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/engine-instruments-warning-dark.webp" alt="Map with synthetic RPM, oil, CHT, EGT and fuel readings and a highlighted oil-temperature warning" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Simulated engine readings, including an oil-temperature warning against an illustrative limit; not aircraft operating limits.</figcaption>
  </figure>
  <figure class="docs-screenshot" id="docs-engine-instruments-no-data">
    <a class="docs-shot-light" href="/assets/docs/engine-instruments-no-data-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/engine-instruments-no-data-light.webp" alt="Engine widgets showing missing readings after the local telemetry mock has stopped" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/engine-instruments-no-data-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/engine-instruments-no-data-dark.webp" alt="Engine widgets showing missing readings after the local telemetry mock has stopped" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>The same engine widgets after stopping the local simulator: readings are unavailable.</figcaption>
  </figure>
</div>

## Interpret warnings and missing data

Open the map's [system status indicator](/docs/system-status/) to inspect instrument warnings, measured values and configured limits. Temperature alert details can show recent trends.

A previously detected sensor's widget can remain visible with an error outline when data expires. Distinguish an actual threshold violation from **No data**. Check sensor power, gateway connectivity and node status before interpreting the gauge. A connected gateway alone does not prove every sensor is sending current values.

## Continue with a related task

- [Inspect instrument alerts](/docs/system-status/) — review values, limits and trends.
- [Check sensor nodes](/docs/instrument-management/) — investigate missing telemetry.
