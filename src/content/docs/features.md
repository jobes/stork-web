---
title: 'All app features'
description: 'A complete overview of STORK navigation, weather, instruments, traffic, radio, flight records and customization, with requirements and links to guidance.'
order: 3
---

Explore STORK's implemented capabilities by area. For a visual introduction, visit [the app page](/app/); for setup, start with [Getting started](/docs/getting-started/).

This overview reflects the [application source][source]. Features depend on platform, permissions, data coverage and connected equipment. Check [current availability](/downloads/) for distribution information.

## Maps and search

<!-- Inventory coverage: M01–M12 -->

- **[Aviation map](/docs/aviation-map/):** view a vector base map with airports, airspaces and aeronautical layers, plus terrain relief and hillshade.
- **Offline areas:** define and edit multiple rectangular download areas. Download base maps, aviation layers, terrain and airport and airspace details.
- **Download management:** inspect progress, size and completion, cancel downloads or clear offline data.
- **Online and offline together:** use local map data first, fetching missing tiles when a connection is available.
- **Airport search:** search by ICAO code or name, using local records first and online data when local records are absent.
- **Saved-point search:** find locally saved favourites offline.
- **Town and village search:** find places through the online Photon service. This requires internet access.
- **Search actions:** focus the map on a result or add it to your route. Supported names can be found without their exact accents.

Downloaded areas work offline. Live services require their own connection and coverage; downloading a map does not download live weather or traffic.

Read [Navigation & maps](/docs/navigation/) and [Data sources & attribution](/docs/data-sources/).

## Position and route navigation

<!-- Inventory coverage: N01–N20 -->

- **Position sources:** use device GPS or compatible external DroneCAN GPS. The device GPS can take over when external data expires, subject to location permissions and availability.
- **Map modes:** follow the aircraft or browse a north-up overview. Temporarily pan during follow mode and automatically return to aircraft following.
- **Camera preferences:** configure map-mode zoom levels and follow-mode pitch.
- **Heading and track:** see available compass heading on the ground and GPS track in flight on the compass strip.
- **Course prediction:** display a projected course line with configurable time segments and segment count.
- **Multi-waypoint routes:** build routes from airports, places, saved points or coordinates selected on the map.
- **Route editing:** add, remove and reorder waypoints, undo removal and retain route state between app starts.
- **Navigation control:** start or stop tracking progress along your route.
- **Arrival information:** view waypoint and destination distances, estimated time en route and arrival times; a map widget shows time remaining to the next point and destination.
- **Waypoint advancement:** automatically advance near a waypoint using the app's time-to-waypoint criterion.
- **Departure planning:** choose a planned departure time within the supported forecast horizon. Usable forecast winds adjust arrival estimates.
- **Windy handoff:** open your route in the external Windy route planner.

External GPS requires compatible equipment and a gateway. Wind-adjusted estimates require usable forecast data. Opening Windy leaves STORK for an external service.

Read [Navigation & maps](/docs/navigation/), [position sources][position] and [course prediction][course].

## Airports, airspaces and saved places

<!-- Inventory coverage: A01–A08, A14–A16 -->

- **Airport details:** open available runways, elevation, airport type, PPR and other published characteristics directly from the map.
- **Published frequencies:** inspect airport frequencies and send one to a compatible connected radio.
- **Airspace details:** inspect name, class, type, lower and upper limits and available frequencies.
- **Activity display:** distinguish active, inactive and unknown activity through map styling, with source and validity when supplied.
- **Activity fetching:** automatically prefetch supported activity data near the relevant FIR buffer.
- **Saved places:** save locations with a name, description and category icon, including airfields, outlandings, fuel and thermals.
- **Saved-place management:** edit, delete, focus or add a saved point to a route. Saved points remain available offline.

Airport information depends on source completeness. Live airspace activity sources cover **Slovakia and Czechia**; equivalent activity coverage elsewhere is not established. Check source validity and current official information.

Read [airspace activity and coverage][airspaces], [saved places][favorites] and [data sources](/docs/data-sources/).

## Route forecasts

<!-- Inventory coverage: W01–W14 -->

- **Forecast at your aircraft:** view forecast wind at your current location, including without a route.
- **Weather along a route:** inspect waypoint and intermediate forecasts for estimated passage times.
- **Altitude-specific wind and temperature:** view model values at the planned altitude. Use an aircraft default forecast altitude or override individual waypoints.
- **Surface conditions:** inspect forecast surface gusts, precipitation and available low-cloud data.
- **Pressure estimates:** view model-derived QNH and QFE; QFE needs a known reference elevation. These are separate from altimeter calibration settings.
- **Aircraft wind limits:** configure dangerous-wind and surface-gust thresholds for the selected aircraft.
- **Forecast warnings:** review exceeded wind limits and model indications of precipitation, fog, freezing precipitation, snow and thunderstorms.
- **Affected-point details:** inspect the passage time, altitude and forecast values associated with a route warning.
- **Refresh information:** see failed refreshes of existing forecasts and manually request new profiles.
- **Precipitation radar:** display recent RainViewer imagery, animate approximately the preceding hour and inspect frame timestamps.

Forecasts use Open-Meteo/DWD ICON EU and require internet access. Profiles stay in memory for the current session and are not saved for the next app start. Radar requires network data. Forecast warnings do not provide a complete visibility or cloud-ceiling assessment or establish that a route is safe to fly.

Read the [route forecast guide][weather] and [weather data sources](/docs/data-sources/).

## Clock and daylight

<!-- Inventory coverage: W15–W18, U09 -->

- **UTC clock:** show or hide a clock on the map.
- **Local and solar times:** inspect local time, sunrise, sunset, civil dawn, civil dusk and day length when calculable.
- **Twilight countdown:** see the time until the next civil twilight event.
- **Sunset warning:** choose a warning lead time before sunset.

Solar calculations work offline from GPS coordinates. The sunset warning requires a fresh position fix.

## Flight and engine instruments

<!-- Inventory coverage: I01–I21, U07 -->

- **Groundspeed and airspeed:** view GPS groundspeed and compatible sensor IAS, with source availability in speed details.
- **Speed limits:** configure low and high caution and warning thresholds.
- **Altitude and flight level:** use available barometric or GPS altitude and view flight level referenced to standard pressure.
- **Terrain and AGL:** inspect terrain elevation below the aircraft and calculate height above ground using usable altitude and terrain data.
- **QNH calibration:** set reference pressure manually or use automatic estimates based on terrain on the ground and GPS and pressure observations in flight.
- **Variometer:** view barometric climb or sink rate, with suitable GPS data as fallback.
- **GPS diagnostics:** inspect the position source, satellite count and horizontal and vertical accuracy when available.
- **Engine speed:** view DroneCAN RPM, including the STORK fast-RPM message.
- **Oil readings:** monitor oil temperature and pressure against configured thresholds.
- **Cylinder readings:** view separate CHT and EGT values for reported cylinders or channels.
- **Fuel quantity:** view reported percentage and available volume in litres. This does not measure fuel consumption.
- **Aircraft-specific limits:** configure engine thresholds and applicable display ranges per aircraft.
- **Reading status:** distinguish threshold violations from unavailable or expired readings; inspect temperature trends in alert details.

Engine readings, IAS and barometric pressure require compatible external sensors and a working connection. The speed dialog shows IAS and GS; a separate TAS readout is not established. TAS is used for route planning and arrival calculations.

Read [engine telemetry][engine], [airspeed telemetry][airspeed], [altitude and QNH][altitude] and [variometer details][vario].

## Traffic and visual advisories

<!-- Inventory coverage: T01–T15 -->

- **OGN:** receive aircraft positions over the internet.
- **PureTrack:** receive an additional traffic feed with the required access and authentication.
- **Local GDL90:** receive traffic from a compatible UDP source; configure bind address, port and target expiry.
- **Combined traffic:** merge matching identifiable aircraft across sources to reduce duplicates.
- **Aircraft presentation:** distinguish categories, track direction and flying or stationary targets.
- **Target details:** inspect available registration, model, altitude, speed, vertical speed, distance, source and last-report information.
- **Filtering:** set horizontal and vertical filters and hide selected aircraft IDs.
- **Optional OGN position sharing:** transmit your position in flight with a configured aircraft identity and valid GPS data.
- **Motion projection:** estimate target movement and show position uncertainty.
- **Proximity evaluation:** account for predicted horizontal and vertical proximity, turning, vertical motion and nearby co-circling aircraft.
- **Visual advisories:** highlight threat targets in red and show closest-approach information. Configure lookahead time and separation thresholds.

Coverage depends on sources, connectivity and equipment. Advisories are visual and supplement lookout. GDL90 support does not imply compatibility testing with every receiver; GDL90 ownship reports are not claimed as a navigation GPS source.

Read [Traffic & collision awareness](/docs/traffic/).

## VHF radio control

<!-- Inventory coverage: R01–R11 -->

- **Radio widget:** view active and standby frequencies and reported station names.
- **Status indicators:** monitor reported transmit, receive, Dual Watch and error states.
- **Frequency control:** set active or standby channels and swap them.
- **Dual Watch:** enable or disable dual monitoring.
- **Nearby frequencies:** browse airports and airspaces with frequencies, ordered by distance, or tune from their map details.
- **Favourite frequencies:** save, remove, reorder and quickly select regular channels.
- **Audio controls:** adjust available volume, squelch, VOX and intercom settings, plus exposed microphone-channel gains.
- **Channel validation:** validate aviation-band frequencies and supported channel designators, including 8.33 kHz channels.

Requires a radio or adapter implementing the STORK DroneCAN radio protocol and a compatible gateway. Controls depend on what the connected radio exposes; an on-screen PTT control is not established.

Read [radio control and compatibility][radio].

## Flight recording and logbook

<!-- Inventory coverage: L01–L13, L15–L16, L19–L20 -->

- **Automatic flight detection:** use IAS or fallback GPS speed with a configured threshold. A 30-second grace period tolerates short GPS outages.
- **Current flight:** track flight time and accumulated distance.
- **Local recording:** store position and selected flight and engine telemetry, including telemetry outside an active flight while the app runs.
- **Background positioning:** continue obtaining position subject to permissions and operating-system process management.
- **Interrupted-flight recovery:** close an unfinished flight on the next start using its last stored telemetry timestamp.
- **Flight history:** browse records and available statistics, including altitude and speed summaries, ascent, descent and distance.
- **Record management:** edit name, pilot, aircraft and notes, filter by pilot or aircraft, or delete a flight and its associated records.
- **GPX export:** export and share a track with timestamps and altitude.
- **Logbook totals:** enter prior flight hours and counts; view summaries for today, week, month, year and all time.
- **Alert history:** inspect active and completed alerts in the current session and stored alert events associated with recorded flights.

Background operation is not guaranteed after force-stop or process termination. Recorded telemetry contains selected fields; radio fields are excluded.

Read [flight recording and logbook details][blackbox].

## Profiles and display preferences

<!-- Inventory coverage: L14, L17–L18, U01–U06, U08 -->

- **Pilot and aircraft profiles:** create, edit and switch local profiles.
- **Aircraft planning settings:** retain cruising speed, default forecast altitude, weather limits and OGN settings per aircraft.
- **Pilot PIN:** guard selected profile operations with a PIN. This does not encrypt profile storage.
- **Themes and languages:** choose light or dark mode and English or Slovak, or follow system preferences.
- **Map labels and controls:** adjust map text independently of the shared control and instrument scale.
- **Widget arrangement:** move map widgets in layout-edit mode and retain positions for each pilot. Shared scaling does not mean independent resizing of every widget.
- **Units:** configure speed, altitude, AGL, temperature and pressure units, with an independent wind-speed preference.

Read [profile management][profiles] and [profile-scoped settings][scoped].

## Connected instrument management

<!-- Inventory coverage: D01–D12 -->

- **Network connection:** connect DroneCAN instruments through a Cannelloni UDP gateway.
- **Gateway discovery:** discover gateways using mDNS, enable automatic selection or choose a gateway and retain its configuration.
- **Connection recovery:** automatically reconnect after interruptions.
- **Dynamic node IDs:** participate in DroneCAN dynamic node ID allocation.
- **Instrument list:** inspect node names, identifiers, health, mode, uptime and last contact.
- **Hardware and firmware information:** read available versions, build identifiers and other node information.
- **Diagnostics:** inspect transport and CAN counters and changes between readings.
- **Node restart:** request a restart from a supporting node.
- **Parameters:** read and edit supported numeric, boolean and text parameters.
- **Persistent configuration:** request storage or erasure when the node supports it.
- **Firmware updates:** select firmware and serve it to a compatible node, with progress and outcome feedback.

Available actions depend on each node's implemented services. App support does not establish availability or certification of a hardware product.

Read [DroneCAN instrument management][instruments] and [Hardware architecture](/docs/hardware-architecture/).

## System status and platforms

<!-- Inventory coverage: U10–U15 -->

- **Combined status:** see prioritized GPS, telemetry, instrument, traffic, weather and map-data problems.
- **Problem details:** inspect causes and available supporting readings.
- **Display awake:** keep the display awake while the app is in use.
- **Source information:** inspect data-provider descriptions and attribution.
- **Development builds:** Check the [source repository](https://github.com/jobes/stork) for current platform requirements and build instructions. Development support does not imply a published package or store listing.
- **Open source:** inspect and modify the application under GPL-3.0-only, subject to that license and third-party licenses.

See [availability](/downloads/), [Licensing & branding](/docs/licensing/) and [Data sources & attribution](/docs/data-sources/).

## Before use

Read [Safety & limitations](/docs/safety/). STORK provides supplemental situational awareness and is not certified avionics. Use required aircraft instruments and current official information.

[source]: https://github.com/jobes/stork/tree/46f49e4bae571165edbda863c01316f5d545a55d
[offline]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/offline-maps.md
[search]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/features/map/data/services/map_search.dart
[navigation]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/navigation.md
[position]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/map-location.md
[course]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/course-line.md
[metadata]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/aeronautical-metadata.md
[airspaces]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/active-airspaces.md
[favorites]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/favorites.md
[weather]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/flight-weather.md
[radar]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/features/map/presentation/providers/map_radar.dart
[engine]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/engine-telemetry.md
[airspeed]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/airspeed-telemetry.md
[altitude]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/architecture/altitude-resolution-and-terrain.md
[vario]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/vario.md
[speed-dialog]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/features/telemetry/presentation/dialogs/speed_details_dialog.dart
[alert-ui]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/features/map/presentation/components/controls/map_alert_indicator.dart
[traffic]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/traffic.md
[cas]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/features/telemetry/domain/utils/cas_evaluator.dart
[radio]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/vhf-radio.md
[radio-controller]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/features/telemetry/presentation/providers/vhf_radio_controller.dart
[blackbox]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/black-box-logging.md
[profiles]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/pilot-and-aircraft-management.md
[telemetry]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/features/telemetry/presentation/providers/telemetry_provider.dart
[location-provider]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/core/services/location_provider.dart
[flight-records]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/features/telemetry/presentation/pages/flight_records_page.dart
[telemetry-state]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/features/telemetry/domain/models/telemetry_state.dart
[instruments]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/dronecan-instruments.md
[telemetry-architecture]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/architecture/telemetry-architecture.md
[display]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/features/settings/presentation/providers/display_preferences_provider.dart
[scoped]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/documentation/features/scoped-settings.md
[app-settings]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/features/settings/domain/models/app_settings.dart
[alerts]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/features/map/presentation/providers/map_alerts_provider.dart
[main]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/lib/main.dart
[platform]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/AGENTS.md
[readme]: https://github.com/jobes/stork/blob/46f49e4bae571165edbda863c01316f5d545a55d/README.md
