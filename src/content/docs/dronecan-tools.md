---
title: 'Inspect the DroneCAN connection'
description: 'Open DroneCAN tools, inspect the gateway connection and understand local UDP traffic counters.'
order: 28
reviewedAt: '2026-12-10'
---

First [connect a compatible gateway](/docs/gateway-connection/), then open **Settings → Instruments and connection → Open DroneCAN tools**. The action is enabled while the gateway is connected. The workspace opens on **Overview** and also contains **Generator**, **Graphs** and **Messages**.

Node discovery, details and parameter configuration remain in **Instruments and connection**. Open a node there for **Configuration**, **Files** or **Update firmware**. There is no separate DroneCAN entry in the main map menu.

## Check connection identity

Overview shows connection status, the selected gateway name, IP address and UDP port, the app's local UDP port and allocated node ID. A connected socket can still be waiting for node-ID allocation. After disconnection, the previous gateway identity and traffic totals remain available for diagnosis.

<div class="docs-screenshots">
  <figure class="docs-screenshot">
    <a class="docs-shot-light" href="/assets/dronecan/overview-light.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/overview-light.webp" alt="DroneCAN Overview with a test gateway, local node ID and UDP traffic counters" width="412" height="892" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/dronecan/overview-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/overview-dark.webp" alt="DroneCAN Overview with a test gateway, local node ID and UDP traffic counters" width="412" height="892" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Rendered app interface · Simulated data. Test gateway identity and fixed connection statistics.</figcaption>
  </figure>
</div>

## Interpret the counters

| Counter                  | What it measures                                                           |
| ------------------------ | -------------------------------------------------------------------------- |
| Packets sent             | Complete UDP datagrams accepted by the local socket                        |
| Packets received         | All datagrams received on the active socket, including invalid ones        |
| Invalid received packets | The subset of received datagrams with unsupported or malformed contents    |
| Send errors              | Rejected datagrams or synchronous socket send failures                     |
| Socket errors            | Asynchronous errors, unexpected stream closure or connection socket errors |
| Data sent/received       | Byte totals and current KB/s; 1 KB is 1024 bytes                           |
| Last packet received     | The latest datagram, even if invalid                                       |
| Counting since           | The start of the selected-gateway session                                  |

These are **local UDP counters**, not individual CAN frames or DroneCAN transfers. One packet can carry several frames. A successful send does not establish that the gateway or instrument received it. These counters do not measure CAN bus errors or DroneCAN CRC errors; use a node's [Transport stats](/docs/instrument-management/#inspect-a-node) for its reported statistics.

Totals survive socket reconnects and disconnection, but selecting another gateway resets them. They are held in memory only. Overview refreshes its displayed snapshot once per second without polling remote nodes.

## Choose a task

- [Plot received telemetry](/docs/dronecan-graphs/) — compare numeric values over time.
- [Inspect received messages](/docs/dronecan-messages/) — filter transfers and inspect decoded fields or raw bytes.
- [Send test broadcasts](/docs/dronecan-generator/) — test compatible equipment on the ground using the real network.
- [Manage node files](/docs/dronecan-files/) — browse, edit, export and upload files through supported node services.
- [Configure an instrument](/docs/instrument-management/) — inspect identity, health and parameters in settings.

## Implementation reference

This guide describes [the source implementation](https://github.com/jobes/stork/blob/cbbcdf6ff1eae63585da5b543705317424ff25df/documentation/features/dronecan-overview.md) at commit `cbbcdf6`. Implemented in source does not imply a published app package; check [Downloads & source code](/downloads/).
