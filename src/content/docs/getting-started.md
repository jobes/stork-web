---
title: 'Getting started'
description: 'Run a development build, find your position, inspect the map and prepare for your first ground session with STORK.'
order: 1
---

Start here for your first ground session with the STORK Android app. Hardware exploration and contributing are optional next steps.

## 1. Get a development build running

Start with [Downloads & source code](/downloads/) for the current distribution status and source links. The STORK app is not yet available for public download. If you want to build it yourself, follow the prerequisites and setup instructions in the [STORK repository](https://github.com/jobes/stork#readme).

The repository setup covers Flutter, native dependencies and the required openAIP API key. An Android device with location services and an internet connection is enough to explore the map; external instruments are optional.

## 2. Find your position and explore the map

Once you have a development build running, get familiar with it on the ground:

1. Open the map with an internet connection, or with map data already downloaded for your area.
2. To display your position, enable device location services and grant location permission when requested. Check that a usable position fix is available.
3. Find your flying area, then inspect an airport or airspace using the [Aviation map guide](/docs/aviation-map/).
4. Review the map and instrument settings for readability on your device before use in the cockpit.

You should be able to locate your area, open an airport's details and distinguish browsing the map from following your position. If you cannot, use the [map troubleshooting table](/docs/aviation-map/#if-something-looks-wrong) before continuing.

## 3. Prepare before every flight

**Complete a pre-flight briefing and check current weather, NOTAMs, and other relevant aeronautical information from official sources before departure.**

Use the [pre-flight app checklist](/docs/safety/#pre-flight-app-checklist) to check positioning, offline coverage, power and connections. Read [Safety & limitations](/docs/safety/) before use. STORK supplements your preparation and required instruments; its data can be incomplete, delayed or out of date.

## Choose your next guide

- [Aviation map](/docs/aviation-map/) — step-by-step controls and map readability.
- [Traffic & collision awareness](/docs/traffic/) — connect a source and understand the display.
- [All app features](/docs/features/) — capability reference, requirements and technical reading.
- [Navigation & maps](/docs/navigation/) — navigation overview.
- [Data sources](/docs/data-sources/) — coverage, connectivity and freshness.

## Explore hardware

The hardware projects are intended to connect sensors and other equipment to the app through a DroneCAN network. The DroneCAN Gateway is intended to provide the connection between that network and a phone or tablet.

- Browse the [hardware catalog](/hardware/) for each module's intended role and current development status.
- Read [Hardware architecture](/docs/hardware-architecture/) for the proposed connections and what still needs validation.
- Visit [Downloads & source code](/downloads/) for firmware repositories and hardware design-file availability. Firmware source and hardware design packages are separate resources.

Check the documentation for the specific module before attempting a build or connection. App protocol support alone does not establish that a physical module is available or compatible with your equipment.

## Build or contribute

Developers, pilots and electronics enthusiasts can help with code, documentation, reproducible bug reports and feedback. Start with the [Contributing guide](/docs/contributing/) and review the [development roadmap](/docs/roadmap/) for the wider project direction.
