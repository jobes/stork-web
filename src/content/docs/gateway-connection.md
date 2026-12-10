---
title: 'Connect a DroneCAN gateway'
description: 'Discover a Cannelloni UDP gateway, select it and check incoming instrument data.'
order: 25
reviewedAt: '2026-12-10'
---

The app connects to compatible DroneCAN instruments through a Cannelloni UDP gateway. Follow the specific hardware's wiring, power and network instructions; app protocol support alone does not establish a module's availability or compatibility.

**Connection terms:** DroneCAN is the instrument message protocol; a gateway bridges its CAN network to the phone or tablet. Cannelloni carries CAN frames over the local network, and mDNS discovers the gateway. See the [terms reference](/docs/glossary/) for a short explanation of each.

## Connect and select a gateway

1. On the ground, power the gateway and instruments according to their documentation. Connect the Android device to the gateway's reachable network.
2. Open the map menu, then **Settings → Instruments and connection**.
3. Use **Search again** to discover gateways through mDNS.
4. Enable **Auto-select device** for automatic selection, or turn it off and choose the intended gateway under **Selected device**.
5. Check **Gateway connected**, then inspect the DroneCAN instrument list on the same page.
6. Return to the map and verify that expected readings update. A saved gateway selection or a connected socket alone does not prove usable instrument telemetry.

The gateway selection is retained, and the app attempts to reconnect after interruptions. The app also participates in dynamic DroneCAN node-ID allocation; individual nodes must support the services they need.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-gateway-connection">
    <a class="docs-shot-light" href="/assets/docs/gateway-connection-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/gateway-connection-light.webp" alt="Instruments and connection page showing Gateway connected, Auto-select device, Selected device, Search again and a synthetic node" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/gateway-connection-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/gateway-connection-dark.webp" alt="Instruments and connection page showing Gateway connected, Auto-select device, Selected device, Search again and a synthetic node" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Local mock gateway and synthetic node identity. This is a simulated equipment connection.</figcaption>
  </figure>
</div>

## Open connection diagnostics

While the gateway is connected, choose **Open DroneCAN tools** on this settings page. **Overview** shows connection identity, local UDP packet/byte counters and socket errors; these are distinct from a node's transport statistics. See [Inspect the DroneCAN connection](/docs/dronecan-tools/). The other tabs provide a test-message generator, received telemetry graphs and a passive message log.

## If no gateway or readings appear

Check the device's network, gateway power and mDNS reachability, then search again. With multiple gateways, confirm the selected device. If the gateway connects but instruments do not report, check the CAN network and node power using the hardware's documentation and [instrument diagnostics](/docs/instrument-management/).

Open [system status](/docs/system-status/) for link loss or stale-data details. Changing networks can affect internet traffic and weather separately from local telemetry.

## Continue with a related task

- [Inspect connected nodes](/docs/instrument-management/) — confirm identity, health and current contact.
- [Check engine telemetry](/docs/engine-instruments/) — verify expected readings.
- [Check radio control](/docs/vhf-radio/) — continue if your radio supports the protocol.
