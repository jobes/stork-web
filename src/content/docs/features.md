---
title: 'All app features'
description: 'Find a step-by-step guide for each STORK workflow, from offline maps and routes to instruments, flight records and connected equipment.'
order: 3
reviewedAt: '2026-12-10'
---

Find a capability below and open its usage guide. New to STORK? Start with [Getting started](/docs/getting-started/) or the [visual app introduction](/app/).

**Requirements:** Permissions, coverage and equipment vary by feature. Check [build availability](/downloads/) before starting.

## Maps and search

- **[Use the aviation map](/docs/aviation-map/):** browse aviation layers and terrain, follow your position and adjust the camera.
- **[Download and manage offline maps](/docs/offline-maps/):** prepare maps, terrain and airport/airspace details, then verify coverage offline.
- **[Search airports and places](/docs/map-search/):** find airports, local favourites or online towns; show a result or add it to your route.

## Position and route navigation

- **[Build and follow a route](/docs/route-planning/):** edit waypoints, set departure and altitude, follow progress and arrival estimates, or open the plan in Windy.

## Airports, airspaces and saved places

- **[Inspect airports and airspace activity](/docs/airports-airspaces/):** read airport details, frequencies, vertical limits and activity validity. **Live activity: Slovakia and Czechia.**
- **[Save and manage favourite places](/docs/saved-places/):** keep named locations offline and reuse them in routes.

## Route forecasts

- **[Plan with route forecasts](/docs/route-weather/):** inspect conditions at planned altitude and passage time, set wind limits and review warnings.
- **[View precipitation radar history](/docs/weather-radar/):** animate recent RainViewer imagery and check frame timestamps.

**Internet required.** Forecast profiles last for the current session only. Warnings do not provide a complete visibility or cloud-ceiling assessment.

## Clock and daylight

- **[Use the clock and daylight information](/docs/clock-daylight/):** read UTC/local time and solar events, and set a sunset warning.

## Flight and engine instruments

- **[Read flight instruments and set QNH](/docs/flight-instruments/):** inspect speed, altitude, AGL, variometer and GPS quality; adjust QNH and the projected course line.
- **[Monitor engine readings and limits](/docs/engine-instruments/):** read RPM, temperatures, oil pressure and fuel quantity; distinguish limit warnings from missing data.

- **[Set instrument limits](/docs/instrument-limits/):** configure aircraft-specific speed and engine thresholds.

**External sensors and a gateway required** for IAS, barometric pressure and engine readings. TAS is a planning input; fuel quantity does not measure consumption.

## Traffic and visual advisories

- **[Connect and interpret traffic](/docs/traffic/):** connect OGN, PureTrack or local GDL90; inspect report age, filters and predicted-proximity advisories.

**Coverage varies; advisories supplement lookout.** Optional [OGN position sharing](/docs/profiles/#configure-ogn-position-sharing) is configured separately from reception.

## VHF radio control

- **[Control a compatible VHF radio](/docs/vhf-radio/):** tune and swap channels, use nearby frequencies and favourites, and adjust supported audio controls.

**Requires a compatible gateway and STORK DroneCAN radio or adapter.** Controls depend on the equipment; an on-screen PTT control is not established.

## Flight recording and logbook

- **[Record, review and export flights](/docs/flight-recording/):** prepare automatic recording, review statistics and alerts, edit records and export GPX tracks.

**Android app and location permissions required.** Process termination can interrupt recording. Manage prior totals in profiles below.

## Profiles and display preferences

- **[Manage pilot and aircraft profiles](/docs/profiles/):** manage local identities, aircraft planning settings, OGN sharing and logbook totals.
- **[Customize appearance, units and widget layout](/docs/display-layout/):** choose theme, language and units; scale controls and arrange each pilot's widgets.

## Connected instrument management

- **[Connect a DroneCAN gateway](/docs/gateway-connection/):** discover and select a Cannelloni UDP gateway and verify incoming data.
- **[Inspect and configure DroneCAN instruments](/docs/instrument-management/):** check node health and versions, investigate communication and manage supported parameters.
- **[Update firmware on a compatible instrument](/docs/firmware-updates/):** transfer a matching image and verify the restarted node.

- [Inspect the DroneCAN connection](/docs/dronecan-tools/) — open the tools and interpret local UDP counters.
- [Send DroneCAN test messages](/docs/dronecan-generator/) — manage one-shot and repeating broadcasts for ground testing.
- [Plot received DroneCAN telemetry](/docs/dronecan-graphs/) — compare numeric values with independent ranges.
- [Inspect received DroneCAN messages](/docs/dronecan-messages/) — filter transfers and inspect decoded fields or raw bytes.
- [Manage files on a DroneCAN node](/docs/dronecan-files/) — edit, export, upload and verify supported device files.

**Node services depend on the equipment.** See [Hardware architecture](/docs/hardware-architecture/) for development status and validation requirements.

## System status and platforms

- **[Read system status and alert history](/docs/system-status/):** investigate GPS, telemetry, traffic, weather and map problems, and review session alerts.

See the [source repository](https://github.com/jobes/stork) for build requirements and [Licensing & branding](/docs/licensing/) for reuse terms. Development support does not imply a published package or store listing.

## Before use

Read [Safety & limitations](/docs/safety/). STORK provides supplemental situational awareness and is not certified avionics. Use required aircraft instruments and current official information.
