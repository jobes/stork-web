---
title: 'App features & requirements'
description: 'What STORK implements, which features need a connection, and where to find the technical documentation.'
order: 3
reviewedAt: '2026-11-29'
---

STORK is an open-source flight navigation application. The capabilities below are documented in the [application repository](https://github.com/jobes/stork). They describe the implementation, rather than the availability of a published binary or compatibility with every device.

## Plan and navigate

Build routes from waypoints, reorder legs and add locally saved favourites. Navigation includes ETA and ETE, automatic waypoint advancement, GPS follow mode and a predictive course line. Airport and airspace details use [openAIP](https://www.openaip.net/) metadata.

Download vector maps built from [OpenStreetMap](https://www.openstreetmap.org/copyright) data and delivered as [Protomaps](https://protomaps.com/) PMTiles before departure. Terrain elevation comes from [Mapterhorn](https://mapterhorn.com/). Downloaded maps and locally cached information can be used offline; this does not make live traffic, weather or airspace activity services available without a connection. See [Navigation & maps](/docs/navigation/).

## Route forecasts

The flight forecast uses the [DWD ICON EU Native model](https://www.dwd.de/EN/ourservices/nwp_forecast_data/nwp_forecast_data.html), delivered by [Open-Meteo](https://open-meteo.com/en/docs/dwd-api). It shows wind and temperature at planned altitude, surface gusts and precipitation at points along a route. Departure time, waypoint altitudes and forecast wind feed into wind-adjusted arrival estimates. Aircraft profiles can define wind and gust warning limits.

Forecast profiles are fetched over the internet and retained only in memory for the current app session. A previously fetched profile may remain usable for its covered times if a refresh fails, but it is not an offline weather download. The app shows refresh and availability information.

Model forecasts can miss local effects. Weather warnings do not provide a complete visibility or cloud-ceiling assessment and cannot establish that a flight is safe. Verify weather using appropriate aviation briefing sources.

Read the [flight forecast documentation](https://github.com/jobes/stork/blob/main/documentation/features/flight-weather.md).

Precipitation radar imagery displayed on the map is provided by [RainViewer](https://www.rainviewer.com/).

## Airspace information

The app displays airport and airspace information from [openAIP](https://www.openaip.net/) alongside active-airspace status. Activity data comes from [LPS SR](https://gis.lps.sk/) in Slovakia and [ŘLP ČR / AMC ČR](https://aup.rlp.cz/) in Czechia; do not assume equivalent live activity coverage elsewhere.

Coverage, source freshness and connectivity affect what is displayed. Verify operational information against current official briefing sources.

## Traffic awareness

[OGN](https://www.glidernet.org/), [PureTrack](https://puretrack.io/) and local GDL90 receiver data feed the traffic display. Aircraft identification details come from the [OGN Device Database](https://ddb.glidernet.org/). Filtering and predictive collision warnings are configurable. Traffic availability depends on the chosen source, its setup and connectivity. See [Traffic & collision awareness](/docs/traffic/) for limitations.

## Instruments and connected equipment

Widgets can be repositioned, with a shared control scale that is independent of map label size. Layout positions are saved per pilot, and instrument limits are saved per aircraft. The interface supports light and dark modes, configurable units, pilot and aircraft profiles, and English and Slovak languages.

DroneCAN telemetry uses a compatible Cannelloni UDP bridge. Supported telemetry includes indicated airspeed and engine readings such as RPM, fuel, oil pressure and temperature, CHT and EGT. Engine gauges include configurable threshold alarms. Vertical-speed estimation can use barometric or GPS inputs.

Compatible DroneCAN VHF radio equipment can expose radio monitoring and control, nearby frequency discovery and saved frequencies. The app also includes DroneCAN node discovery, diagnostics and parameter configuration.

These software capabilities require the appropriate equipment and configuration. They do not mean the proposed STORK hardware modules are commercially available or certified. See [Hardware architecture](/docs/hardware-architecture/).

## Flight records

Automatic takeoff and landing detection supports flight duration and distance tracking. Flight tracks and available telemetry are stored locally, with flight statistics and pilot/aircraft associations. GPX export shares a flight track through the device's share sheet.

Read the [flight logging documentation](https://github.com/jobes/stork/blob/main/documentation/features/black-box-logging.md).

## Data providers

Read [Data sources & attribution](/docs/data-sources/) for the providers of maps, terrain, weather, radar, airspace activity, traffic and location services.

## Setup and safety

Start with [Getting started](/docs/getting-started/) and read [Safety & limitations](/docs/safety/). STORK is supplemental situational awareness software, not certified avionics. Use the required instruments and appropriate official information for your flight.
