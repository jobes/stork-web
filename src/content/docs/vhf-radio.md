---
title: 'Control a compatible VHF radio'
description: 'Tune active and standby channels, manage favourites and use supported audio controls.'
order: 21
reviewedAt: '2026-11-29'
---

You need a radio or adapter implementing the STORK DroneCAN radio protocol and a compatible [gateway connection](/docs/gateway-connection/). Available controls depend on what the radio exposes. Set up and verify the connection on the ground.

## Open and check the radio

1. Wait for the radio to report and its map widget to appear.
2. Check active and standby channels and reported station names. TX, RX, Dual Watch and error indicators represent reported radio states.
3. Tap the radio widget to open its controls. If controls are disabled, check radio errors and connectivity.

## Tune and swap channels

1. In the quick view, select an entry under nearby or favourite frequencies.
2. Choose **Set as Standby** or **Set as Active**, then check the resulting radio state. Nearby entries use available airport and airspace data around your current position.
3. Use the swap control to exchange active and standby channels.
4. Open **Advanced** to toggle Dual Watch if the connected radio supports it, and verify the reported state.
5. To enter a channel manually, open **Advanced**, enter the channel in `XXX.XXX` format and use its apply checkmark. Validation checks the aviation band and supported 25 kHz/8.33 kHz designators; read any validation error before retrying.

You can also select a published frequency from [airport or airspace details](/docs/airports-airspaces/). Check current official frequency information before use.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-vhf-radio-quick">
    <a class="docs-shot-light" href="/assets/docs/vhf-radio-quick-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/vhf-radio-quick-light.webp" alt="Radio COM1 quick controls with active and standby channels, swap, nearby channels and favourites" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/vhf-radio-quick-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/vhf-radio-quick-dark.webp" alt="Radio COM1 quick controls with active and standby channels, swap, nearby channels and favourites" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>COM1 quick controls with simulated radio telemetry. Recorded nearby channels are not current operational guidance.</figcaption>
  </figure>
  <figure class="docs-screenshot" id="docs-vhf-radio-standby-menu">
    <a class="docs-shot-light" href="/assets/docs/vhf-radio-standby-menu-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/vhf-radio-standby-menu-light.webp" alt="Nearby radio channel menu with Set as ACTIVE and Set as STANDBY actions" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/vhf-radio-standby-menu-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/vhf-radio-standby-menu-dark.webp" alt="Nearby radio channel menu with Set as ACTIVE and Set as STANDBY actions" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Channel actions in the simulated COM1 session. No real radio is operated.</figcaption>
  </figure>
</div>

## Manage favourites and audio

Open **Manage Favorites** in the quick view. Enter a channel and name to add it, drag list handles to reorder it, or remove an entry with its delete control.

In **Advanced**, expand the audio controls. Change available volume, squelch, VOX, intercom or microphone-channel gains, then use the corresponding apply checkmark. Only configure controls the connected equipment supports. An on-screen PTT control is not established by this guide.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-vhf-radio-advanced">
    <a class="docs-shot-light" href="/assets/docs/vhf-radio-advanced-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/vhf-radio-advanced-light.webp" alt="Radio advanced view with frequency Apply controls, Dual Watch and expanded volume, squelch, VOX, intercom and microphone settings" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/vhf-radio-advanced-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/vhf-radio-advanced-dark.webp" alt="Radio advanced view with frequency Apply controls, Dual Watch and expanded volume, squelch, VOX, intercom and microphone settings" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Expanded audio controls for the simulated radio. Available controls depend on the connected equipment.</figcaption>
  </figure>
</div>

## If a command fails

Read the dialog's error message and check the radio, gateway and node. Reopen the dialog to load a fresh snapshot of reported settings; compare the map widget and physical radio. A validation success alone does not prove that the radio accepted a command.

## Continue with a related task

- [Inspect published frequencies](/docs/airports-airspaces/) — find airport and airspace channels.
- [Check the connection](/docs/gateway-connection/) — resolve missing radio status.
