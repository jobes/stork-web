---
title: 'Use the clock and daylight information'
description: 'Show UTC time, inspect solar events and configure a sunset warning.'
order: 18
reviewedAt: '2026-11-29'
---

The clock combines UTC and device-local time with solar calculations at your GPS position. Solar calculations work offline; a fresh position fix is needed for the sunset warning.

## Show the clock and set a warning

1. Open **Settings → Map → Widget settings**.
2. Enable **Show UTC clock**.
3. Set **Sunset warning (min)** to your desired lead time before sunset.
4. Return to the map and confirm that the clock is visible. Use [widget layout settings](/docs/display-layout/) if you need to move it.

## Read solar events

Tap the UTC clock to open **Time and sun**. Check local time and its UTC offset, sunrise, sunset, start and end of civil twilight, and day length where calculable. The countdown points to the next civil dawn or civil dusk event, which may be on the following day.

Sunset and the end of civil twilight are different events. The warning lead time is measured before sunset; the countdown label identifies its own event.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-clock-daylight">
    <a class="docs-shot-light" href="/assets/docs/clock-daylight-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/clock-daylight-light.webp" alt="Time and sun dialog with UTC, local offset, civil twilight, sunrise, sunset and day length" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/clock-daylight-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/clock-daylight-dark.webp" alt="Time and sun dialog with UTC, local offset, civil twilight, sunrise, sunset and day length" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Time and daylight at the public practice position. Recorded example, not a current briefing.</figcaption>
  </figure>
</div>

## If times are missing or unexpected

Check GPS position freshness and the device date, time and timezone. Some solar events cannot be calculated for every location and date. Do not use the countdown as a substitute for applicable flight rules or an official briefing.

## Continue with a related task

- [Review departure planning](/docs/route-planning/) — compare the plan with solar-event times.
- [Move the clock widget](/docs/display-layout/) — put it where it is readable.
