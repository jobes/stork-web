---
title: 'Send DroneCAN test messages'
description: 'Send one-shot or repeating test broadcasts, apply payload edits and stop active streams.'
order: 29
reviewedAt: '2026-12-10'
---

**Use this tool for ground testing on an appropriately isolated network. It sends messages to the real CAN bus through the gateway.** Test broadcasts can affect connected equipment; they do not inject simulated values directly into the app's flight telemetry.

Open **Settings → Instruments and connection → Open DroneCAN tools → Generator**. Sending requires a connected gateway and an allocated, non-anonymous app node ID.

## Prepare a message

1. Select the message type. Structured editors support **Engine RPM**, complete **Engine status (1120)**, **Indicated airspeed** and **Fuel tank status**.
2. Enter values using each field's displayed units and bounds. Engine status includes sensor readings and 0–16 cylinders. Decimal commas are accepted; unavailable floating sensor readings can be left empty where supported.
3. Review the technical details: type ID, signature and encoded payload.
4. Choose **Send once** for one immediate broadcast, or set an interval from **100 to 60000 ms** and choose **Start repeating**. The timer is not a real-time timing guarantee.

**Custom message (hex)** accepts a decimal data type ID, the matching 64-bit DSDL signature and an encoded payload of 0–1023 bytes. It broadcasts messages only, not service requests or responses. Payload bytes exclude CAN framing, transfer CRC and tail bytes.

## Manage repeating messages

**Add message** creates an independent draft. Select its chip to edit it; multiple messages can repeat at different intervals, and another message can be sent manually alongside them.

While a message repeats, value edits remain a draft until **Apply values** replaces the whole active payload. Invalid drafts cannot be applied. Stop the repeat before changing its type, custom ID/signature or interval.

<div class="docs-screenshots">
  <figure class="docs-screenshot">
    <a class="docs-shot-light" href="/assets/dronecan/generator-light.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/generator-light.webp" alt="DroneCAN Generator with two repeating messages, a fuel message draft and the global Stop all control" width="412" height="892" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/dronecan/generator-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/generator-dark.webp" alt="DroneCAN Generator with two repeating messages, a fuel message draft and the global Stop all control" width="412" height="892" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Rendered app interface · Simulated data. Two active repeats and a separately selected third message.</figcaption>
  </figure>
</div>

## Stop transmission

**Stop** stops the selected message; **Stop all** in the app-wide active-message strip stops every repeat. Already queued transfers can still be transmitted. Removing a message stops its own timer.

**Returning to the map, switching tabs or opening a node dialog does not stop repetition.** The active-message strip remains visible and provides **Open generator** and **Stop all**.

A connection reset, gateway change or background/hidden/detached app lifecycle stops all repeats. A send failure stops the affected message and leaves an error notice. Reconnection or returning to the app does not restart them automatically. Drafts are held in memory for the app session.

Sent counts confirm acceptance by the gateway socket, not remote reception. Use [Messages](/docs/dronecan-messages/) or [Graphs](/docs/dronecan-graphs/) only when test traffic is actually received back from the network; local sends are not fabricated as received data.

## Implementation reference

This guide describes [the source implementation](https://github.com/jobes/stork/blob/cbbcdf6ff1eae63585da5b543705317424ff25df/documentation/features/dronecan-generator.md) at commit `cbbcdf6`. Implemented in source does not imply a published app package; check [Downloads & source code](/downloads/).
