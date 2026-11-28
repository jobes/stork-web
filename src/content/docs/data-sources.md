---
title: 'Data sources & attribution'
description: 'Providers of STORK maps, terrain, aviation information, forecasts, radar, traffic and location services.'
order: 4
reviewedAt: '2026-11-27'
---

STORK combines data from the providers below. This list follows the application's [Data sources screen](https://github.com/jobes/stork/blob/main/lib/features/settings/presentation/pages/data_sources_page.dart) and the corresponding service implementations.

## Maps and terrain

| Provider                                                                                            | What STORK uses                                                                                                                                     |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)                             | Geographic base-map data, including settlements, roads and landscape features.                                                                      |
| [Protomaps](https://protomaps.com/)                                                                 | Vector tiles for the OpenStreetMap base map.                                                                                                        |
| [openAIP](https://www.openaip.net/)                                                                 | Aeronautical layers and information about airports, airspaces, navigation aids and radio frequencies, including airport images.                     |
| [Mapterhorn](https://mapterhorn.com/)                                                               | Terrain elevation tiles used for hillshading and height-above-ground calculations.                                                                  |
| [STORK data distribution on Hugging Face](https://huggingface.co/datasets/jobes666/openaip-mptiles) | Hosting for STORK's packaged openAIP data and supporting airport catalogs. Hugging Face hosts the package; openAIP is the aeronautical data source. |

Downloaded map tiles and locally cached information can be used offline. Their presence does not establish that the data is current. MapLibre is the rendering software and PMTiles is a tile archive format; neither name identifies the original data provider.

## Weather

| Provider                                                                                                   | What STORK uses                                                                                                                                           |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Open-Meteo](https://open-meteo.com/en/docs/dwd-api)                                                       | API delivery of forecast profiles used for route weather, planned-altitude weather and wind-adjusted arrival estimates.                                   |
| [Deutscher Wetterdienst (DWD)](https://www.dwd.de/EN/ourservices/nwp_forecast_data/nwp_forecast_data.html) | The ICON EU Native numerical weather model requested through Open-Meteo (`dwd_icon_eu_native`). DWD supplies the model; Open-Meteo delivers the API data. |
| [RainViewer](https://www.rainviewer.com/)                                                                  | Precipitation radar imagery displayed as a map layer. Radar imagery and model forecasts are separate sources.                                             |

Forecasts are fetched over the internet and held in memory for the current app session. A previously fetched profile may remain usable for its covered times during a refresh failure; it is not a persistent offline forecast download. Forecast coverage and local accuracy vary. Read the [feature guide](/docs/app-features/#route-forecasts) for the planning limitations.

## Airspace activity

| Provider                                         | What STORK uses                                                                             |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| [LPS SR — Slovakia](https://gis.lps.sk/)         | A public GIS service reporting current Slovak airspace reservations and activity.           |
| [ŘLP ČR / AMC ČR — Czechia](https://aup.rlp.cz/) | Published Airspace Use Plans (AUP) and Updated Use Plans (UUP) for Czech airspace activity. |

These activity feeds complement openAIP airspace geometry and metadata. Current activity coverage is specific to Slovakia and Czechia; do not infer equivalent live activity data elsewhere. The Slovak service reports current state, while Czech plans include validity periods.

## Traffic

| Provider or input                                       | What STORK uses                                                                                                                                                                  |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Open Glider Network (OGN)](https://www.glidernet.org/) | Aircraft position reports received through the OGN APRS feed.                                                                                                                    |
| [OGN Device Database (DDB)](https://ddb.glidernet.org/) | Aircraft identification and registration details associated with traffic targets. This is metadata, rather than a separate live position feed.                                   |
| [PureTrack](https://puretrack.io/)                      | An additional aircraft position feed, when enabled and connected.                                                                                                                |
| Local GDL90-compatible receiver                         | Traffic supplied by the connected receiver, such as Stratux or SkyEcho 2. GDL90 is a data format, not a central traffic provider; the underlying source depends on the receiver. |

Source coverage, receiver equipment, service configuration and connectivity affect the displayed traffic. See [Traffic & collision awareness](/docs/traffic/).

[SafeSky](https://www.safesky.app/) can also supply traffic through the local GDL90 connection.

## Search, location and aircraft measurements

| Provider or input                            | What STORK uses                                                                                             |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [Photon — Komoot](https://photon.komoot.io/) | City and municipality search. Airport search uses the aeronautical catalog.                                 |
| [ipapi.co](https://ipapi.co/)                | Approximate IP-based location when GPS location cannot be obtained. This is a fallback, not a GPS position. |
| Device GPS and sensors                       | Own position and locally available device measurements.                                                     |
| Compatible onboard instruments               | Flight and engine telemetry supplied through DroneCAN/Cannelloni, depending on the installed equipment.     |

Provider attribution does not guarantee completeness, freshness or service availability. Use appropriate official briefing sources and required instruments for flight decisions. See [Safety & limitations](/docs/safety/) and [Licensing & branding](/docs/licensing/).
