---
title: 'Manage pilot and aircraft profiles'
description: 'Create and switch local profiles, configure aircraft planning and OGN sharing, and enter prior logbook totals.'
order: 23
reviewedAt: '2026-11-29'
---

Profiles keep local pilot and aircraft details for planning and flight records. Create the intended profiles before recording a flight.

## Create or switch profiles

1. Open the map menu and tap its pilot and aircraft header to open the profile page.
2. Open the pilot selector. Select an existing pilot or choose **Add new pilot**, enter **Pilot Name**, optionally set a PIN and select **Create**. A newly created pilot becomes active after a successful save.
3. Use the pilot edit action to update details or configure a numeric PIN. Enter the PIN when requested for protected switching or deletion operations.
4. Open the aircraft selector. Select an existing aircraft or choose **Add new aircraft**, enter **Registration Mark / Name** and select **Create**. Open its edit control to configure planning settings.
5. Return to the profile page and verify both active selections.

Pilot PIN protection guards selected app operations. It does not encrypt stored profile data. Profiles are stored locally; do not assume account sync or recovery on another device.

## Configure aircraft planning

In the aircraft editor, enter cruising speed as planned TAS and the default forecast altitude in ft AMSL. Review dangerous-wind and surface-gust limits for [route forecasts](/docs/route-weather/), then select **Save** below the planning fields. Reopen the editor and check that the values were retained.

## Configure OGN position sharing

Receiving traffic and transmitting your position are separate choices. Configure sharing for the intended aircraft only; do not reuse another aircraft's identity.

1. In the aircraft editor, scroll to **OGN Configuration**.
2. Enter your assigned **OGN Device ID** as exactly six hexadecimal characters: digits `0–9` and letters `A–F`. The app validates this format; a format check does not prove that the identity belongs to your aircraft.
3. Select **Save** beside the ID field **before** enabling sharing. Saving the planning fields above does not save this ID field.
4. Turn on **Send Live Position** only if you intend to share. The switch saves its state separately. If it refuses to turn on, check that a valid ID was saved first and resolve any save error.
5. Close and reopen the aircraft editor. Confirm that the saved ID and sharing switch are retained, and that this aircraft is selected on the profile page.
6. In **Settings → Traffic and alerts**, ensure **Enable OGN** is on and internet access is available. Transmission also requires usable GPS data and flight state.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-profiles-ogn-configuration">
    <a class="docs-shot-light" href="/assets/docs/profiles-ogn-configuration-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/profiles-ogn-configuration-light.webp" alt="Aircraft editor with OGN Configuration, empty OGN Device ID, adjacent Save and Send Live Position switched off" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/profiles-ogn-configuration-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/profiles-ogn-configuration-dark.webp" alt="Aircraft editor with OGN Configuration, empty OGN Device ID, adjacent Save and Send Live Position switched off" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Fictional aircraft with an empty OGN ID and position sharing off.</figcaption>
  </figure>
</div>

The checks above verify configuration, not successful reception by other aircraft or a tracking service. Sharing may not produce a ground transmission while the app is not in flight. Do not perform an unsafe test flight to check it. Turn off **Send Live Position** to stop sharing from this aircraft profile. Use the [traffic guide](/docs/traffic/) to configure reception.

## Add earlier totals and review the logbook

Use the pilot or aircraft settings to enter **Initial Flight Hours** and **Initial Flights** for earlier activity. Save and inspect the profile dashboard for today, week, month, year and all-time hours and counts. Initial values add historical totals; they do not create track records for earlier flights.

## Understand which preferences follow a profile

Aircraft-specific speed and engine limits follow the aircraft. Widget positions follow the pilot. Display units, map zoom, gateway and other shared settings remain global. After switching aircraft, check its limits; after switching pilot, check the restored layout.

Edit an existing flight's pilot or aircraft association in [Flight Records](/docs/flight-recording/). Review deletion confirmations carefully before removing a profile.

## Continue with a related task

- [Set the pilot layout](/docs/display-layout/) — arrange the new pilot's widgets.
- [Use aircraft planning settings](/docs/route-weather/) — check forecast altitude and wind limits.
- [Prepare flight recording](/docs/flight-recording/) — associate new records with the intended profiles.
