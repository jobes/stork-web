---
title: 'Data sources & attribution'
description: 'Providers of STORK maps, terrain, aviation information, forecasts, radar, traffic and location services.'
order: 4
reviewedAt: '2026-11-30'
---

Find each data provider below. For offline availability and freshness checks, jump to [Connectivity, coverage and freshness](#connectivity-coverage-and-freshness).

## Maps and terrain

| Provider                                                                                                            | What STORK uses                                                                           |
| ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [© OpenStreetMap contributors](https://www.openstreetmap.org/) ([license](https://www.openstreetmap.org/copyright)) | Base-map geography: settlements, roads and landscape features.                            |
| [Protomaps](https://protomaps.com/)                                                                                 | Vector tiles for the OpenStreetMap base map.                                              |
| [openAIP](https://www.openaip.net/)                                                                                 | Airports, airspaces, navigation aids, frequencies and airport images.                     |
| [Mapterhorn](https://mapterhorn.com/)                                                                               | Elevation tiles for hillshading and height-above-ground calculations.                     |
| [STORK data distribution on Hugging Face](https://huggingface.co/datasets/jobes666/openaip-mptiles)                 | Hosts packaged openAIP data and airport catalogs; openAIP supplies the aeronautical data. |

MapLibre renders the map; PMTiles is the archive format. Data attribution belongs to the providers above.

## Weather

| Provider                                                                                                   | What STORK uses                                                                   |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| [Open-Meteo](https://open-meteo.com/en/docs/dwd-api)                                                       | Delivers forecast profiles for route weather and wind-adjusted arrival estimates. |
| [Deutscher Wetterdienst (DWD)](https://www.dwd.de/EN/ourservices/nwp_forecast_data/nwp_forecast_data.html) | Supplies the ICON EU Native model (`dwd_icon_eu_native`) delivered by Open-Meteo. |
| [RainViewer](https://www.rainviewer.com/)                                                                  | Precipitation radar imagery, separate from model forecasts.                       |

**Internet required to fetch forecasts.** Coverage and local accuracy vary. Use the [route forecast guide](/docs/route-weather/) to inspect passage time, altitude and warnings.

## Airspace activity

| Provider                                         | What STORK uses                                                                             |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| [LPS SR — Slovakia](https://gis.lps.sk/)         | A public GIS service reporting current Slovak airspace reservations and activity.           |
| [ŘLP ČR / AMC ČR — Czechia](https://aup.rlp.cz/) | Published Airspace Use Plans (AUP) and Updated Use Plans (UUP) for Czech airspace activity. |

**Live activity coverage: Slovakia and Czechia.** These feeds complement openAIP boundaries. Slovakia reports current state; Czech plans include validity periods.

## Traffic

| Provider or input                                       | What STORK uses                                                                                          |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| [Open Glider Network (OGN)](https://www.glidernet.org/) | Aircraft position reports received through the OGN APRS feed.                                            |
| [OGN Device Database (DDB)](https://ddb.glidernet.org/) | Target identification and registration metadata, separate from position reports.                         |
| [PureTrack](https://puretrack.io/)                      | An additional aircraft position feed, when enabled and connected.                                        |
| Local GDL90-compatible receiver                         | Traffic from a local sender, such as Stratux or SkyEcho 2. The underlying source depends on that sender. |

[SafeSky](https://www.safesky.app/) can also supply local GDL90 traffic. GDL90 is a format, not a central provider. See [Traffic & collision awareness](/docs/traffic/) for setup and coverage limitations.

## Search, location and aircraft measurements

| Provider or input                            | What STORK uses                                                                                             |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [Photon — Komoot](https://photon.komoot.io/) | City and municipality search. Airport search uses the aeronautical catalog.                                 |
| [ipapi.co](https://ipapi.co/)                | Approximate IP-based location when GPS location cannot be obtained. This is a fallback, not a GPS position. |
| Device GPS and sensors                       | Own position and locally available device measurements.                                                     |
| Compatible onboard instruments               | Flight and engine telemetry supplied through DroneCAN/Cannelloni, depending on the installed equipment.     |

**Attribution does not establish freshness or completeness.** Use official briefing information and required instruments; see [Safety & limitations](/docs/safety/).

## Connectivity, coverage and freshness

### Base map, terrain and aviation details

**Availability:** Downloaded tiles and locally stored details.

**Check:** Inspect the intended area and needed zoom levels without network access before departure. Check source dates; download completion is not proof of current data.

### Route forecasts

**Availability:** Previously fetched profiles may be usable within the current session and their time range. They are not saved across app starts.

**Check:** Location, altitude, passage time, model validity and download time.

### Precipitation radar

**Availability:** Requires network data; map downloads do not include it.

**Check:** Frame timestamps and radar coverage for your area.

### Airspace activity

**Availability:** Do not depend on a live refresh offline.

**Check:** Slovakia and Czechia only for the documented activity feeds. Check source validity against official information.

### OGN and PureTrack traffic

**Availability:** Require an internet connection.

**Check:** Source status, coverage, configuration and target report age.

### Local GDL90 traffic

**Availability:** Can use a local connection without internet; the sender may have its own online dependency.

**Check:** Receiver status, incoming reports and target expiry.

### Saved places / town search

**Availability:** Saved places are local; Photon town search requires internet.

**Check:** A saved location is not a current aeronautical publication.

## Licenses and provider terms

Keep attribution for the actual data source, even when another service hosts or delivers it. Review these provider pages before redistributing data or operating your own integration:

- [OpenStreetMap copyright and ODbL information](https://www.openstreetmap.org/copyright).
- [Open-Meteo data license and source attribution](https://open-meteo.com/en/licence).
- [Mapterhorn terrain-source attribution](https://mapterhorn.com/attribution); source datasets can have different terms.
- [RainViewer API terms and attribution](https://www.rainviewer.com/api.html).
- [openAIP](https://www.openaip.net/) for its current data and service conditions, and the notices supplied with the [distributed dataset](https://huggingface.co/datasets/jobes666/openaip-mptiles).

Provider licenses, account requirements and usage limits apply independently of STORK. See [Licensing & branding](/docs/licensing/) for project terms.
