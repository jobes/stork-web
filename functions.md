# STORK implemented feature inventory

Working document for reviewing, grouping and later prioritizing STORK's implemented capabilities from a user's perspective. The current order groups features by area; it does not rank their importance or appeal.

- **Reviewed:** 2026-11-29.
- **Source snapshot:** [`jobes/stork` at `46f49e4bae571165edbda863c01316f5d545a55d`](https://github.com/jobes/stork/tree/46f49e4bae571165edbda863c01316f5d545a55d).
- **Evidence reviewed:** application source, technical documentation, all 54 closed issues and their comments, and related changes among 102 closed pull requests.
- **Meaning of implemented:** supported by the reviewed source. This does not establish availability in a particular released APK or runtime verification of every feature on a device.
- **Scope:** implemented application capabilities only. Planned work and unverified claims are excluded. This document makes no hardware release or certification claims.
- **Editing:** keep feature IDs stable when reordering or rewriting rows. Record dependencies and limitations alongside the feature they qualify.

## Maps and search

| ID  | Feature                             | User capability and conditions                                                                                     |
| --- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| M01 | Vector aviation map                 | View the base map, airports, airspaces and other aeronautical layers.                                              |
| M02 | Offline maps                        | Use previously downloaded areas without an internet connection.                                                    |
| M03 | Offline area selection              | Define and edit multiple rectangular areas for download.                                                           |
| M04 | Offline map layers and metadata     | Download the base map, aviation layers, terrain, and airport and airspace details.                                 |
| M05 | Download management                 | Monitor progress, data size and completion; cancel a download or clear offline data.                               |
| M06 | Combined offline and online mapping | Use local data first and fetch missing tiles from the network when available.                                      |
| M07 | Terrain and hillshade               | View relief and use elevation data for related calculations.                                                       |
| M08 | Airport search                      | Search by ICAO code or name, using local records first. Online airport data is used when local records are absent. |
| M09 | Saved-point search                  | Search locally saved favourite points without an internet connection.                                              |
| M10 | Town and village search             | Search through the online Photon service; this part of search requires internet access.                            |
| M11 | Search-result actions               | Focus the map on a result or add it to navigation.                                                                 |
| M12 | Accent-insensitive search           | Match supported accented names without entering their exact diacritics.                                            |

Evidence: [offline maps][offline], [search implementation][search], [search PR #158](https://github.com/jobes/stork/pull/158).

## Position and navigation

| ID  | Feature                               | User capability and conditions                                                                                   |
| --- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| N01 | Device GPS position                   | Display the aircraft position using the phone or tablet's GPS.                                                   |
| N02 | External DroneCAN GPS                 | Use position data from a connected external GPS receiver.                                                        |
| N03 | Internal GPS fallback                 | Return to the device GPS when external GPS data expires, subject to device location availability and permission. |
| N04 | Aircraft-following map                | Move and orient the map with the aircraft during flight.                                                         |
| N05 | Overview mode                         | Browse a north-up map without following the aircraft.                                                            |
| N06 | Temporary panning during follow mode  | Move the map temporarily and automatically resume aircraft following.                                            |
| N07 | Camera preferences                    | Configure zoom levels for map modes and the follow-mode pitch.                                                   |
| N08 | Compass strip                         | See the available compass heading on the ground and GPS track in flight.                                         |
| N09 | Course prediction line                | View a projected flight direction divided into time segments.                                                    |
| N10 | Course-line configuration             | Change the number of segments and the time represented by each segment.                                          |
| N11 | Multi-waypoint routes                 | Build a route from airports, places, saved points or coordinates selected on the map.                            |
| N12 | Route editing                         | Add, remove and reorder points; undo a waypoint removal.                                                         |
| N13 | Route persistence                     | Retain saved route state between application starts.                                                             |
| N14 | Navigation activation                 | Start or stop tracking progress along the route.                                                                 |
| N15 | Route distances and arrival estimates | See distance, estimated time en route and ETA for waypoints and the destination.                                 |
| N16 | Automatic waypoint advancement        | Advance past nearby waypoints using the implemented time-to-waypoint criterion.                                  |
| N17 | Navigation map widget                 | See remaining time to the next waypoint and final destination on the map.                                        |
| N18 | Planned departure                     | Select a departure time for arrival and weather planning within the supported forecast horizon.                  |
| N19 | Wind-adjusted ETA                     | Account for forecast headwind, tailwind and crosswind when usable forecast data is available.                    |
| N20 | Open route in Windy                   | Open the route in the external Windy route planner. This is a handoff, not an embedded Windy forecast.           |

Evidence: [navigation][navigation], [map position][position], [course line][course], [external GPS and heading PR #171](https://github.com/jobes/stork/pull/171).

## Airports, airspaces and saved points

| ID  | Feature                             | User capability and conditions                                                                                                       |
| --- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| A01 | Airport details                     | Open airport information directly from the map.                                                                                      |
| A02 | Runways and airport characteristics | View available runway information, elevation, airport type, PPR and other published attributes. Completeness depends on source data. |
| A03 | Airport frequencies                 | View published frequencies and set them on a compatible connected radio.                                                             |
| A04 | Airspace details                    | View name, class, type, lower and upper limits, and available frequencies.                                                           |
| A05 | Airspace activity                   | Distinguish active, inactive and unknown activity. Implemented AUP/UUP sources cover Slovakia and Czechia.                           |
| A06 | Activity highlighting               | See airspace activity represented by map fill and outline styling.                                                                   |
| A07 | Activity validity and source        | View the activity source and validity window when supplied by the source.                                                            |
| A08 | Airspace activity prefetch          | Automatically fetch supported activity data when approaching the relevant FIR buffer.                                                |
| A14 | Saved map points                    | Save a location with a name, icon and description.                                                                                   |
| A15 | Saved-point categories              | Choose categories such as home, thermal, airfield, outlanding, fuel and other available POI icons.                                   |
| A16 | Saved-point management              | Edit, delete, focus and add saved points to a route; saved points remain available offline.                                          |

Evidence: [aeronautical metadata][metadata], [airspace activity][airspaces], [favourite points][favorites].

## Weather, radar and daylight

| ID  | Feature                        | User capability and conditions                                                                                                                     |
| --- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| W01 | Forecast at the aircraft       | View forecast wind at the current aircraft location, including without a route.                                                                    |
| W02 | Forecast along the route       | View weather at waypoints and intermediate samples for their estimated passage times.                                                              |
| W03 | Wind at flight altitude        | View forecast wind direction and speed interpolated to the planned altitude.                                                                       |
| W04 | Surface gusts                  | View forecast gusts at 10 m above the model surface.                                                                                               |
| W05 | Temperature at altitude        | View model temperature for the selected altitude and time.                                                                                         |
| W06 | Precipitation and low cloud    | Inspect available model precipitation and low-cloud data in forecast details.                                                                      |
| W07 | Estimated QNH and QFE          | View model-derived pressure estimates; QFE requires a known reference elevation. These estimates are separate from altimeter calibration settings. |
| W08 | Waypoint forecast altitude     | Use the aircraft's default forecast altitude or override it for an individual waypoint.                                                            |
| W09 | Aircraft wind limits           | Set aircraft-specific dangerous-wind and surface-gust limits.                                                                                      |
| W10 | Adverse-weather warnings       | Receive visual warnings for exceeded wind limits, precipitation, fog, freezing precipitation, snow and thunderstorms represented by model data.    |
| W11 | Route hazard details           | Open an affected point with passage time, altitude and forecast values.                                                                            |
| W12 | Forecast freshness and refresh | See a failed refresh of an existing forecast and manually request new profiles.                                                                    |
| W13 | Precipitation radar            | Display available recent RainViewer radar imagery on the map.                                                                                      |
| W14 | Radar history playback         | Animate available imagery from approximately the preceding hour and see frame timestamps.                                                          |
| W15 | UTC map clock                  | View current UTC time on the map.                                                                                                                  |
| W16 | Local time and solar events    | View local time, sunrise, sunset, civil dawn, civil dusk and day length when calculable.                                                           |
| W17 | Twilight countdown             | See the time to the next civil twilight event.                                                                                                     |
| W18 | Sunset warning                 | Configure a warning window before sunset. Solar calculations work offline from GPS coordinates; the warning requires a fresh fix.                  |

**Weather limits:** forecasts use Open-Meteo/DWD ICON EU and are held only during the current application session. They are not persisted for the next start. Radar needs network data. Forecast warnings do not provide a complete visibility or cloud-ceiling assessment and do not establish that a route is safe to fly.

Evidence: [flight forecast and limitations][weather], [radar PR #148](https://github.com/jobes/stork/pull/148), [radar implementation][radar], [clock and solar events PR #151](https://github.com/jobes/stork/pull/151).

## Flight and engine instruments

| ID  | Feature                              | User capability and conditions                                                                         |
| --- | ------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| I01 | Groundspeed (GS)                     | View speed over the ground from GPS.                                                                   |
| I02 | Indicated airspeed (IAS)             | View IAS from a compatible DroneCAN sensor.                                                            |
| I03 | IAS and GS comparison                | View both readings and their source availability in speed details.                                     |
| I04 | Speed limits                         | Configure low and high caution/warning thresholds with visual status.                                  |
| I05 | Altitude                             | Use barometric altitude or GPS altitude according to available sources.                                |
| I06 | Flight level (FL)                    | Display altitude referenced to standard pressure.                                                      |
| I07 | Height above ground (AGL)            | Calculate aircraft altitude minus the available terrain elevation beneath it.                          |
| I08 | Terrain elevation below the aircraft | View ground elevation from terrain tiles.                                                              |
| I09 | Manual QNH                           | Enter and adjust the reference pressure used for barometric altitude.                                  |
| I10 | Automatic QNH estimation             | Calibrate on the ground using terrain and in flight using GPS and pressure observations.               |
| I11 | Variometer                           | View climb and sink rate derived from barometric data, with suitable GPS data as fallback.             |
| I12 | GPS diagnostics                      | View position source, satellite count and horizontal/vertical accuracy when available.                 |
| I13 | Engine RPM                           | View engine speed from DroneCAN, including the STORK fast-RPM message.                                 |
| I14 | Oil temperature                      | View the reading and its status against configured thresholds.                                         |
| I15 | Oil pressure                         | View the reading and its status against configured thresholds.                                         |
| I16 | Cylinder head temperatures (CHT)     | View separate readings for multiple reported cylinders.                                                |
| I17 | Exhaust gas temperatures (EGT)       | View separate readings for multiple reported channels.                                                 |
| I18 | Fuel quantity                        | View the reported percentage and available volume in litres. This is not fuel-consumption measurement. |
| I19 | Engine instrument limits             | Configure instrument thresholds and applicable display ranges per aircraft.                            |
| I20 | Missing instrument data              | Distinguish supported instruments, threshold violations and unavailable or expired readings.           |
| I21 | Temperature trends                   | Inspect whether temperature is rising, falling or steady in alert details.                             |

**Instrument dependencies:** engine readings, IAS and barometric pressure require compatible external sensors and a working connection. AGL also requires usable altitude and terrain data. The reviewed speed dialog displays IAS and GS; a separate measured/calculated TAS readout is not established, despite closed issue #45. TAS is used in route planning and ETA calculations.

Evidence: [engine telemetry][engine], [airspeed telemetry][airspeed], [altitude and QNH][altitude], [variometer][vario], [speed dialog][speed-dialog], [alert and trend details][alert-ui].

## Traffic and collision advisories

| ID  | Feature                          | User capability and conditions                                                                                     |
| --- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| T01 | OGN traffic                      | Receive aircraft positions from the Open Glider Network over the internet.                                         |
| T02 | PureTrack traffic                | Receive an additional traffic source with the required access, authentication and connection.                      |
| T03 | Local GDL90 reception            | Receive traffic from a compatible local UDP source using GDL90.                                                    |
| T04 | GDL90 configuration              | Configure bind address, port and target expiry time.                                                               |
| T05 | Multi-source traffic merging     | Merge targets with matching identifiable aircraft IDs and reduce duplicates across sources.                        |
| T06 | Aircraft types and motion states | Distinguish aircraft categories, track direction and flying/stationary targets on the map.                         |
| T07 | Traffic details                  | View available registration, model, altitude, speed, vertical speed, distance, source and last-report information. |
| T08 | Traffic filtering                | Configure horizontal range and vertical separation filters.                                                        |
| T09 | Hide selected aircraft           | Suppress selected aircraft IDs in traffic display.                                                                 |
| T10 | Own-position sharing to OGN      | Optionally transmit position in flight with a configured aircraft identity and valid GPS data.                     |
| T11 | Traffic position projection      | Estimate target movement and show position uncertainty.                                                            |
| T12 | Predicted proximity evaluation   | Evaluate future horizontal and vertical proximity, including turning and vertical motion.                          |
| T13 | Co-circling adjustment           | Adjust proximity evaluation when both aircraft are circling nearby.                                                |
| T14 | Visual collision advisory        | Highlight a threat target in red and display an advisory banner with closest-approach information.                 |
| T15 | Collision-advisory settings      | Configure the lookahead time and horizontal/vertical thresholds.                                                   |

**Traffic limits:** GDL90 protocol support does not establish tested compatibility with every receiver model named in an issue or documentation. GDL90 ownship reports are excluded from traffic targets; this inventory does not claim that they provide the navigation GPS source. Collision advisories are visual and depend on available traffic and own-aircraft data.

Evidence: [traffic][traffic], [CAS evaluator][cas], [GDL90 PR #87](https://github.com/jobes/stork/pull/87), [traffic settings and hidden IDs][app-settings].

## VHF radio control

| ID  | Feature               | User capability and conditions                                                                   |
| --- | --------------------- | ------------------------------------------------------------------------------------------------ |
| R01 | Radio map widget      | View active and standby frequencies and reported station names.                                  |
| R02 | Radio status          | See transmit, receive, Dual Watch and error indicators.                                          |
| R03 | Frequency setting     | Set the active or standby frequency.                                                             |
| R04 | Frequency swap        | Exchange active and standby frequencies.                                                         |
| R05 | Dual Watch            | Enable or disable dual monitoring.                                                               |
| R06 | Nearby frequencies    | View nearby airports and airspaces with frequencies, ordered by distance.                        |
| R07 | Tune from map details | Set a frequency from airport or airspace information.                                            |
| R08 | Favourite frequencies | Add, remove, reorder and quickly select saved frequencies.                                       |
| R09 | Audio settings        | Adjust reported volume, squelch, VOX and intercom controls.                                      |
| R10 | Microphone gain       | Adjust individual microphone channels exposed by the radio.                                      |
| R11 | Frequency validation  | Validate the aviation-band range and supported channel designators, including 8.33 kHz channels. |

**Radio dependency:** monitoring and control require a radio or adapter implementing the relevant STORK DroneCAN protocol. The presence of protocol action constants alone is not evidence of a user-facing control; this inventory does not claim an on-screen PTT function.

Evidence: [VHF radio documentation][radio], [radio controller][radio-controller].

## Flight recording, logbook and profiles

| ID  | Feature                             | User capability and conditions                                                                                                 |
| --- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| L01 | Automatic flight detection          | Detect flight using IAS or fallback GPS speed and the configured threshold.                                                    |
| L02 | Short GPS-outage tolerance          | Keep the current flight alive during a short GPS outage using the implemented 30-second grace period.                          |
| L03 | Current flight time and distance    | View flight duration and accumulated distance.                                                                                 |
| L04 | Automatic black-box recording       | Store available position and selected flight and engine telemetry locally.                                                     |
| L05 | Telemetry outside an active flight  | Record telemetry without an associated flight while the application is running.                                                |
| L06 | Background location tracking        | Continue obtaining position using background-service settings, subject to permissions and operating-system process management. |
| L07 | Unfinished-flight recovery          | Close an unfinished flight on the next start using its last stored telemetry timestamp.                                        |
| L08 | Flight history                      | Browse recorded flights and their details.                                                                                     |
| L09 | Flight statistics                   | Inspect available altitude and speed maxima/averages, ascent, descent, distance and other recorded summaries.                  |
| L10 | GPX export                          | Export and share the recorded track with timestamps and altitude.                                                              |
| L11 | Edit flight metadata                | Change a flight's name, pilot, aircraft and notes.                                                                             |
| L12 | Filter flight history               | Select records by pilot and aircraft.                                                                                          |
| L13 | Delete a flight                     | Remove a flight and its associated stored records.                                                                             |
| L14 | Multiple pilots and aircraft        | Create, edit and switch local profiles.                                                                                        |
| L15 | Initial logbook totals              | Enter flight hours and counts accumulated before using the application.                                                        |
| L16 | Flight-time summaries               | View flight hours and counts for today, week, month, year and all time.                                                        |
| L17 | Pilot-profile PIN                   | Require a PIN for selected profile operations. This is a local operation guard, not encrypted profile storage.                 |
| L18 | Aircraft-specific planning settings | Store cruising speed, default forecast altitude, weather limits and OGN settings per aircraft.                                 |
| L19 | Session alert history               | Inspect active and completed alert episodes during the current application session.                                            |
| L20 | Recorded flight alerts              | Open stored alert events associated with a recorded flight.                                                                    |

**Recording limits:** background execution is subject to the operating system; it is not a guarantee of continued recording after force-stop or process termination. Black-box telemetry does not include every field in application state: radio fields are excluded by the reviewed field-selection logic.

Evidence: [black-box recording][blackbox], [pilot and aircraft management][profiles], [flight detection][telemetry], [background location configuration][location-provider], [flight history and recorded alerts][flight-records], [recorded telemetry fields][telemetry-state].

## External instrument connection and management

| ID  | Feature                       | User capability and conditions                                                                          |
| --- | ----------------------------- | ------------------------------------------------------------------------------------------------------- |
| D01 | DroneCAN over a network       | Connect CAN instruments through a Cannelloni UDP gateway.                                               |
| D02 | Automatic gateway discovery   | Discover available gateways using mDNS and enable automatic selection.                                  |
| D03 | Gateway selection             | Select a gateway and retain its configuration.                                                          |
| D04 | Connection recovery           | Handle interrupted data and reconnect automatically.                                                    |
| D05 | Dynamic DroneCAN node ID      | Participate in DroneCAN dynamic node ID allocation.                                                     |
| D06 | DroneCAN instrument list      | View nodes, names, identifiers, health, mode, uptime and last contact.                                  |
| D07 | Hardware and firmware details | Read available hardware/software versions, build identifiers and other node information.                |
| D08 | Communication diagnostics     | Inspect transport and CAN counters, including changes between readings.                                 |
| D09 | Node restart                  | Send a restart request to a supporting node.                                                            |
| D10 | Instrument parameters         | Read and edit supported numeric, boolean and text parameters.                                           |
| D11 | Store or erase configuration  | Request persistent configuration storage or erasure when supported by the node.                         |
| D12 | Firmware update               | Select firmware and serve it to a compatible node through DroneCAN, with progress and outcome feedback. |

**Device dependency:** available data and actions depend on the services implemented by each connected node. These application capabilities do not establish the release status or availability of a STORK hardware product.

Evidence: [DroneCAN instruments][instruments], [PR #140](https://github.com/jobes/stork/pull/140), [telemetry and connection architecture][telemetry-architecture].

## Customization and system status

| ID  | Feature                               | User capability and conditions                                                                                                                         |
| --- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| U01 | Light and dark themes                 | Select a theme or follow the system preference.                                                                                                        |
| U02 | English and Slovak                    | Select a language or follow the system language.                                                                                                       |
| U03 | Map label size                        | Adjust map text size independently of instrument controls.                                                                                             |
| U04 | Control and instrument scale          | Adjust overlay/control scale independently of map label size. This is shared scaling, not a claim of independent resizing of every widget.             |
| U05 | Movable widgets                       | Reposition instrument widgets on the map in layout-edit mode.                                                                                          |
| U06 | Per-pilot layout                      | Retain separate widget positions for individual pilot profiles.                                                                                        |
| U07 | Per-aircraft limits                   | Switch instrument thresholds with the selected aircraft.                                                                                               |
| U08 | Display units                         | Change speed, altitude, AGL, temperature and pressure units; wind speed has an independent unit preference.                                            |
| U09 | UTC clock preferences                 | Show or hide the clock and configure the sunset-warning lead time.                                                                                     |
| U10 | Combined system status                | See prioritized GPS, telemetry, instrument, traffic, weather and map-data problems.                                                                    |
| U11 | Problem explanations                  | Open alert details with the cause and available supporting readings.                                                                                   |
| U12 | Keep the display awake                | Use the application's wakelock behavior while it is in use.                                                                                            |
| U13 | Data-source information               | Inspect attribution and descriptions for map, aviation, weather and traffic sources.                                                                   |
| U14 | Android and Linux development targets | Use the implemented Android and Linux targets, subject to platform requirements. This does not assert a particular published package or store listing. |
| U15 | Open-source application               | Inspect and modify the published application source under GPL-3.0-only, subject to its license and third-party licenses.                               |

**Platform evidence:** the reviewed `AGENTS.md` and Linux instructions identify Android and Linux as active development targets. The README introduction still contains an older Android-only statement. Do not infer support for other platforms from generated project folders or issue templates.

Evidence: [display preferences][display], [profile-scoped settings][scoped], [application settings][app-settings], [system alerts][alerts], [startup and wakelock][main], [platform scope][platform], [README and license information][readme].

## Prioritization workspace

No user-interest ranking has been assigned yet. A later pass can add priority, target audience and website-placement columns while retaining the IDs above. Keep implementation dependencies visible when turning these rows into public copy.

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
