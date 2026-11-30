---
title: 'Safety & limitations'
description: 'Understand the limits of STORK navigation, weather, traffic and connected instruments, and the need for independent information and required aircraft equipment.'
order: 6
reviewedAt: '2026-11-29'
---

**STORK is experimental navigation software for supplemental situational awareness, with an evolving hardware ecosystem. Do not use it as a substitute for required aircraft instruments, official briefing information or pilot judgement.**

The pilot in command remains responsible for safe operation and compliance with applicable regulations. Cross-check displayed information with reliable independent sources. **The absence of a warning does not confirm that conditions are safe or that no hazard exists.**

## Navigation and airspace

Position fixes, map data, airport details and airspace information may be inaccurate, incomplete or out of date. GPS reception and external connections can fail. Downloaded maps do not guarantee current information or access to live services.

Check current official aeronautical information and applicable airspace restrictions independently. Do not interpret missing activity information or an inactive map indication as permission to enter an airspace. Route and arrival estimates do not establish terrain clearance or that a route is suitable to fly.

Read [Navigation concepts](/docs/navigation/) and [Data sources & attribution](/docs/data-sources/).

## Weather

Model forecasts and radar imagery can be delayed, unavailable or unrepresentative of local conditions. Check their timestamps and validity. Downloading maps does not download live weather.

Weather warnings do not provide a complete assessment of visibility, cloud ceiling or other flight conditions. A route without warnings is not confirmation of suitable weather. Use current official aviation weather information and a complete pre-flight briefing for flight decisions.

Read [Route forecasts](/docs/features/#route-forecasts) and [Weather data sources](/docs/data-sources/#weather).

## Traffic and visual advisories

Traffic feeds may omit aircraft or deliver delayed or incorrect positions. Coverage depends on the source, equipment and connection; filters can also hide targets. An empty traffic display does not mean the surrounding airspace is clear.

Treat predicted positions and proximity advisories as estimates. They supplement lookout and do not guarantee detection or separation. Do not rely on an alert to draw attention to every nearby aircraft.

Read [Traffic & collision awareness](/docs/traffic/).

## Instruments and connected hardware

Sensor readings and wireless links can fail, become stale or report incorrect values. Cross-check flight and engine readings against independent aircraft instruments. Calculated terrain height and AGL depend on the quality of position, altitude and terrain data; do not rely on them to ensure obstacle clearance.

Check units, pressure settings and aircraft-specific alert thresholds before use. Configured thresholds do not establish the operating limits of your aircraft or engine.

App protocol support does not establish that a hardware module is available, compatible with your installation or certified. Before installing or operating prototype hardware in an aircraft, obtain suitable engineering review, follow the documentation and limitations for the specific design, and comply with applicable regulations. If installation, testing, failure-mode or environmental limitations are undocumented, do not assume the design is suitable for aircraft use.

Read [Flight and engine instruments](/docs/features/#flight-and-engine-instruments) and [Hardware architecture](/docs/hardware-architecture/).

## Prepare before flight

Get familiar with the app and connected equipment on the ground. Before departure, check device power, positioning, downloaded map coverage, data freshness and connections. Keep independent navigation information and required aircraft instruments available if the app, device or connected equipment fails.

Read [Getting started](/docs/getting-started/#3-prepare-before-every-flight).

### Pre-flight app checklist

- Check device charge, power supply, mounting and screen readability.
- Confirm a usable position fix; an initial map centre alone is not a GPS fix.
- With network access disabled, inspect your intended area at the zoom levels you need and open airport and airspace details. Restore connectivity if you need live services.
- Check data dates and validity against your current official briefing, including weather and airspace restrictions.
- Confirm units, pressure settings, selected aircraft and its configured thresholds.
- Check connected sensors and traffic-source status; investigate stale or missing readings on the ground.
- Keep independent navigation information and required aircraft instruments available if the device or app fails.
