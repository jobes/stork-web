---
title: 'Getting started'
description: 'Complete your first ground session: create profiles, set units, build a practice route and verify offline coverage.'
order: 1
reviewedAt: '2026-11-29'
---

Start here for your first ground session with the STORK Android app. Hardware exploration and contributing are optional next steps.

## 1. Get a development build running

Start with [Downloads & source code](/downloads/) for the current distribution status and source links. The STORK app is not yet available for public download. If you want to build it yourself, follow the prerequisites and setup instructions in the [STORK repository](https://github.com/jobes/stork#readme).

The repository setup covers Flutter, native dependencies and the required openAIP API key. An Android device with location services and an internet connection is enough to explore the map; external instruments are optional.

## 2. Complete a first ground session

Work through this practice session while stationary. Use two familiar nearby airports as example waypoints; the route is an exercise, not a flight recommendation. No external sensors or radio are needed.

### Create your profiles and choose units

1. Open the map menu and tap the pilot and aircraft header.
2. Open the pilot selector, choose **Add new pilot**, enter **Pilot Name** and select **Create**. A PIN is optional. Confirm that the new pilot is selected.
3. Open the aircraft selector, choose **Add new aircraft**, enter **Registration Mark / Name** and select **Create**. Confirm the selected aircraft. Use an unmistakable practice name if this is not your operational aircraft profile.
4. Return to the map menu and open **Settings → Units and limits**. Choose the speed and altitude units you normally use, plus the AGL unit.
5. Open **Settings → Map** and adjust **Map Font Size** and **Control Size** until labels and instruments are readable.

For editing, switching and profile-specific settings, see [Manage pilot and aircraft profiles](/docs/profiles/). Use [display and layout settings](/docs/display-layout/) for more adjustments.

### Find your position and build a two-point route

1. Return to the map. Enable device location services and allow location access when requested. Check that a usable fix is available; an initial map centre alone is not a GPS fix.
2. Tap the magnifying-glass button and search for your first airport by ICAO code or name.
3. Select the intended result and choose **Show on map**. Tap the airport to inspect its details and verify that you found the intended location.
4. Search for that airport again and choose **Add point to navigation**. Repeat with your second airport.
5. Open **Menu → Route** and check that the list has two waypoints in the intended order. Find the drag handles and **Waypoint actions** menu. See [Build and follow a route](/docs/route-planning/) before changing departure time or following the route.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-getting-started-route">
    <a class="docs-shot-light" href="/assets/docs/getting-started-route-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/getting-started-route-light.webp" alt="Route list with two practice waypoints, reorder handles, waypoint action buttons and Start" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/getting-started-route-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/getting-started-route-dark.webp" alt="Route list with two practice waypoints, reorder handles, waypoint action buttons and Start" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Two practice waypoints before starting navigation. Demonstration data.</figcaption>
  </figure>
</div>

### Download and verify the practice area

1. Open **Menu → Offline maps**, pan to the practice area and choose **Select area**.
2. Draw a rectangle covering both airports and the route between them, then choose **Download maps**.
3. Wait for both tile and metadata downloads to finish and for **Ready to use offline**. The [offline map guide](/docs/offline-maps/) explains editing areas and resolving failed downloads.
4. Disable internet access temporarily. Return to the main map, inspect both airports and open their details. Check useful zoom levels along the route.
5. Restore connectivity for live services. Downloaded maps do not include live weather or traffic.

You have completed this session when the intended profiles and units are selected, both waypoints are in the Route list and their map coverage and airport details remain usable without internet access. If a check fails, resolve it with the linked guide before continuing.

## 3. Prepare before every flight

**Complete a pre-flight briefing and check current weather, airspace restrictions and other relevant aeronautical information from official sources before departure.**

Use the [pre-flight app checklist](/docs/safety/#pre-flight-app-checklist) to check positioning, offline coverage, power and connections. Read [Safety & limitations](/docs/safety/) before use. STORK supplements your preparation and required instruments; its data can be incomplete, delayed or out of date.

For unfamiliar abbreviations or connection terms, use [Terms used in these guides](/docs/glossary/).

## Continue from your practice route

- [Plan with route forecasts](/docs/route-weather/) — set planning altitude and time, then inspect conditions at passage time.
- [Read flight instruments and set QNH](/docs/flight-instruments/) — understand the sources behind the displayed readings.
- [Record, review and export flights](/docs/flight-recording/) — prepare recording and learn how to review a completed flight.
- [Connect a DroneCAN gateway](/docs/gateway-connection/) — continue only if you have compatible equipment.

Return to the [documentation overview](/docs/) to choose another task. The [feature catalog](/docs/features/) lists capabilities and requirements.

## Explore hardware

The hardware projects are intended to connect sensors and other equipment to the app through a DroneCAN network. The DroneCAN Gateway is intended to provide the connection between that network and a phone or tablet.

- Browse the [hardware catalog](/hardware/) for each module's intended role and current development status.
- Read [Hardware architecture](/docs/hardware-architecture/) for the proposed connections and what still needs validation.
- Visit [Downloads & source code](/downloads/) for firmware repositories and hardware design-file availability. Firmware source and hardware design packages are separate resources.

Check the documentation for the specific module before attempting a build or connection. App protocol support alone does not establish that a physical module is available or compatible with your equipment.

## Build or contribute

Developers, pilots and electronics enthusiasts can help with code, documentation, reproducible bug reports and feedback. Start with the [Contributing guide](/docs/contributing/) and review the [development roadmap](/docs/roadmap/) for the wider project direction.
