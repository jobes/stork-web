---
title: 'Inspect received DroneCAN messages'
description: 'Filter the passive receive log and inspect decoded fields, transfer details and hexadecimal payloads.'
order: 31
reviewedAt: '2026-12-10'
---

Open **Settings → Instruments and connection → Open DroneCAN tools → Messages**. The passive log shows complete transfers actually forwarded by the selected gateway, including observable services between other nodes. Locally sent frames are not fabricated as reception.

## Capture and filter

Capture starts on the first opening of Messages and continues across tab/route changes for the app session. Rows are chronological, oldest first, with local receive time including milliseconds. Scroll horizontally on narrow screens to see every column.

Filters combine together: enter an exact type ID or part of a known DSDL name, a source node ID (0–127), and a destination node ID or **All** for broadcasts. An empty destination matches any destination. Filters apply to retained history without changing capture.

<div class="docs-screenshots">
  <figure class="docs-screenshot">
    <a class="docs-shot-light" href="/assets/dronecan/messages-light.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/messages-light.webp" alt="DroneCAN Messages table with simulated broadcasts, service requests and responses, timestamps and node filters" width="1280" height="800" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/dronecan/messages-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/messages-dark.webp" alt="DroneCAN Messages table with simulated broadcasts, service requests and responses, timestamps and node filters" width="1280" height="800" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Rendered app interface · Simulated data. Known and unknown types, with broadcast and service traffic.</figcaption>
  </figure>
</div>

**Stop** pauses adding rows and retains existing history. **Start** clears the previous history and retention counters and begins a new capture, keeping the filters. Messages received while stopped are not backfilled. These controls do not stop graphs, normal telemetry or the generator.

The newest row follows automatically while you are at the bottom. Scrolling into history preserves your position; **Latest messages** returns to the bottom.

## Inspect a transfer

Tap a row for a stable snapshot of its source, destination, type and full receive date/time. Expand **Transfer details** for transfer ID, priority, size and integrity. Known messages show decoded fields, including per-cylinder engine data and supported service fields. The original payload remains available as selectable hexadecimal bytes.

<div class="docs-screenshots">
  <figure class="docs-screenshot">
    <a class="docs-shot-light" href="/assets/dronecan/message-detail-light.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/message-detail-light.webp" alt="DroneCAN message details with simulated engine status fields and unavailable sensor values" width="412" height="892" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/dronecan/message-detail-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/message-detail-dark.webp" alt="DroneCAN message details with simulated engine status fields and unavailable sensor values" width="412" height="892" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Rendered app interface · Simulated data. Decoded engine status; unavailable readings remain unavailable.</figcaption>
  </figure>
</div>

Unknown types remain visible with their numeric ID and raw bytes; the app does not guess their fields. Malformed or CRC-invalid payloads are explicit. Unknown signatures are unverified, and single-frame transfers have no transfer CRC. CAN-FD transfers are retained as raw payloads rather than decoded by classic-CAN parsers.

## Understand the limits

History is held only in memory, bounded to **2000 complete transfers and 2 MiB of payload bytes**. The oldest rows are removed when either limit is reached, with a removed-row count. Capture is not a persistent bus recording or a [flight log](/docs/flight-recording/).

Only traffic forwarded by the gateway is visible. Incomplete transfers and CAN error, RTR and standard frames do not appear as rows. These observations do not change normal flight telemetry acceptance or reception. For plotted numeric broadcast fields, use [Graphs](/docs/dronecan-graphs/).

## Implementation reference

This guide describes [the source implementation](https://github.com/jobes/stork/blob/cbbcdf6ff1eae63585da5b543705317424ff25df/documentation/features/dronecan-messages.md) at commit `cbbcdf6`. Implemented in source does not imply a published app package; check [Downloads & source code](/downloads/).
