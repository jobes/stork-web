---
title: 'Getting started'
description: 'Get started with the STORK app, explore the hardware projects, prepare for flight and find ways to contribute.'
order: 1
---

STORK is an open-source flight navigation project with an evolving hardware ecosystem. Choose where to begin: the app, the hardware projects, or contributing to their development.

## 1. Start with the STORK app

Start with [Downloads & source code](/downloads/) for the current distribution status and source links. The STORK app is not yet available for public download. If you want to build it yourself, follow the prerequisites and setup instructions in the [STORK repository](https://github.com/jobes/stork#readme).

Once you have a development build running, get familiar with it on the ground:

1. Open the map with an internet connection, or with map data already downloaded for your area.
2. To display your position, enable device location services and grant location permission when requested. Check that a usable position fix is available.
3. Find your flying area, then inspect an airport or airspace using the [Aviation map guide](/docs/aviation-map/).
4. Review the map and instrument settings for readability on your device before use in the cockpit.

Continue with [Navigation & maps](/docs/navigation/) for route planning and offline map workflows. Read [Data sources](/docs/data-sources/) to understand where displayed information comes from and its coverage and limitations.

## 2. Explore STORK hardware

The hardware projects are intended to connect sensors and other equipment to the app through a DroneCAN network. The DroneCAN Gateway is intended to provide the connection between that network and a phone or tablet.

- Browse the [hardware catalog](/hardware/) for each module's intended role and current development status.
- Read [Hardware architecture](/docs/hardware-architecture/) for the proposed connections and what still needs validation.
- Visit [Downloads & source code](/downloads/) for firmware repositories and hardware design-file availability. Firmware source and hardware design packages are separate resources.

Check the documentation for the specific module before attempting a build or connection. App protocol support alone does not establish that a physical module is available or compatible with your equipment.

## 3. Prepare before every flight

**Complete a pre-flight briefing and check current weather, NOTAMs, and other relevant aeronautical information from official sources before departure.**

Use STORK as a supplementary navigation aid during flight. Its data may be incomplete, delayed, or out of date and does not replace official information, proper flight preparation, or pilot judgement.

Before departure, check positioning, map coverage, data freshness and device power. Use required aircraft instruments independently of STORK and cross-check displayed information with reliable independent sources.

Read [Safety & limitations](/docs/safety/) before using the app or considering prototype hardware for an aircraft.

## 4. Build or contribute

Developers, pilots and electronics enthusiasts can help with code, documentation, reproducible bug reports and feedback. Start with the [Contributing guide](/docs/contributing/) and review the [development roadmap](/docs/roadmap/) for the wider project direction.
