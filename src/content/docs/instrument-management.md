---
title: 'Inspect and configure DroneCAN instruments'
description: 'Check node health and transport counters, edit supported parameters and store node configuration.'
order: 26
reviewedAt: '2026-12-10'
---

First establish a [gateway connection](/docs/gateway-connection/). Available actions depend on each node's implemented DroneCAN services. Perform configuration and restart operations on the ground.

A **node** is one device on the DroneCAN network. Its **node ID** is its network address, separate from its unique hardware identifier. **Transport counters** count communication activity and errors. See [Terms used in these guides](/docs/glossary/) if these are unfamiliar.

## Inspect a node

1. Open **Settings → Instruments and connection** and find the DroneCAN instrument table.
2. Check node ID, name and unique identifier. On a narrow screen, scroll the table horizontally to the right to see **Health**, **Mode**, **Uptime** and **Last seen**. A row remains visible after heartbeats stop, so inspect its age.
3. Refresh the list and read whether all, some or none of the known nodes answered.
4. Tap the node name to open details. Inspect available software and hardware versions, build identifiers and vendor status. Missing fields can mean the node has not answered its information request.
5. Open **Transport stats** to inspect transfers and CAN-interface counters. Values in brackets show changes since the previous reading. Interpret errors against the node and network documentation.

The registry is live session data and clears on a link reset. A protocol certificate-of-authenticity field is not evidence of aviation certification.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-gateway-connection">
    <a class="docs-shot-light" href="/assets/docs/gateway-connection-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/gateway-connection-light.webp" alt="Instruments and connection page with a local mock gateway and synthetic DroneCAN node" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/gateway-connection-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/gateway-connection-dark.webp" alt="Instruments and connection page with a local mock gateway and synthetic DroneCAN node" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Local mock gateway and synthetic node identity. This is a simulated equipment connection.</figcaption>
  </figure>
  <figure class="docs-screenshot" id="docs-instrument-node-details">
    <a class="docs-shot-light" href="/assets/docs/instrument-node-details-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/instrument-node-details-light.webp" alt="Synthetic DroneCAN node details with software and hardware versions, Transport stats and Configuration" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/instrument-node-details-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/instrument-node-details-dark.webp" alt="Synthetic DroneCAN node details with software and hardware versions, Transport stats and Configuration" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Available versions and actions for the synthetic DroneCAN node. The Configuration control is visible below Transport stats.</figcaption>
  </figure>
</div>

## Open device files or network tools

Choose **Files** in node details to browse and edit supported device files; see [Manage files on a DroneCAN node](/docs/dronecan-files/). Text, hex and NPY edits remain local until explicitly uploaded.

For connection counters, received-message graphs, a passive log or test broadcasts, return to **Instruments and connection → Open DroneCAN tools**. The [tools workspace](/docs/dronecan-tools/) does not duplicate the instrument table or node configuration.

## Read and change parameters

1. In node details, open **Configuration** and wait for the parameter scan. The table fills progressively.
2. Select the edit action for the intended parameter. Check its type, reported minimum, maximum and default where supplied.
3. Enter a numeric, boolean or text value of the supported type and save. The node applies the write immediately; the returned value is shown in the table.
4. Use **Store all** if the node supports persistent storage and you intend the configuration to survive restart. Check the reported result.
5. Use **Refresh** to read parameters again and confirm the node's current response.

A parameter change and persistent storage are separate requests. Nodes may omit bounds or defaults; follow the node documentation even when the app does not reject a value.

## Restart or erase configuration

Use **Restart** only after considering unsaved settings and equipment dependencies. Read the confirmation: the node becomes unavailable and may remain offline until power is cycled. Wait for fresh heartbeats and information after restart.

**Erase all** is a destructive configuration action. Use it only when you intend to erase stored settings, read the confirmation and follow the node's guidance on defaults and any required restart.

For firmware images and transfer verification, use the separate [firmware update guide](/docs/firmware-updates/).

## If an action fails

Check connectivity, last contact and the operation result. A partial parameter scan retains values already read but does not establish that the list is complete. A timeout can mean the node does not support a requested service; do not repeatedly write values to infer support.

## Continue with a related task

- [Verify sensor readings](/docs/engine-instruments/) — check the result of configuration.
- [Update compatible firmware](/docs/firmware-updates/) — follow the separate image-transfer procedure.
- [Review system status](/docs/system-status/) — investigate remaining problems.
