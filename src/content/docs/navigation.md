---
title: 'Navigation concepts'
description: 'Understand the difference between a position fix, camera following, route navigation and the sources used for arrival estimates.'
order: 2
reviewedAt: '2026-11-29'
---

This reference explains what STORK's navigation displays mean. For the controls themselves, use [Aviation map](/docs/aviation-map/) or [Build and follow a route](/docs/route-planning/).

## Position, camera and route are separate

### Position fix

**Meaning:** Coordinates supplied by device GPS or a compatible external DroneCAN GPS.

**Check:** Source, freshness and reported accuracy. An initial map centre is not a fix.

### Camera following

**Meaning:** The map camera follows the reported aircraft position and orientation.

**Check:** The GPS button's follow state. Stopping following lets you browse while GPS reception continues.

### Route navigation

**Meaning:** Progress through an ordered list of waypoints.

**Check:** The next waypoint and the Route page's Start/Stop state. Camera following is a separate control.

### Projected course line

**Meaning:** A projection from current position, heading and speed while the app considers the aircraft flying.

**Check:** Segment duration and count. It does not predict turns in your planned route.

In flight, map orientation uses available GPS track; on the ground, available device compass heading can supply orientation. Track is movement over the ground, while compass heading describes orientation. They can differ.

## Speed and arrival estimates

**IAS** is indicated airspeed from a compatible sensor. **GS** is speed over the ground from GPS. **TAS** in the aircraft profile is a planned true airspeed used for route calculations; it is not a separate measured TAS readout in the speed dialog.

On the ground, planning uses the selected aircraft's cruising speed. Usable forecast winds adjust timing for the planned altitude and passage time. In flight, the timing calculation can also use GPS progress and an internal airspeed estimate derived from GPS movement and model wind. Check the timing source shown in navigation details.

**ETE** is estimated time remaining; **ETA** is an estimated arrival clock time. The map widget shows time remaining to the next point and destination. Forecast passage times and route ETA displays are marked UTC; the departure picker accepts local time. If model wind prevents forward progress at the estimated TAS, an ETA may be unavailable.

## Downloaded data and live information

A downloaded area contains base-map tiles, aviation layers, terrain and downloaded airport/airspace metadata. STORK uses local tiles first and can fetch missing tiles online. A map that looks complete while online is not proof of complete offline coverage.

Airspace activity, traffic, forecasts and radar have separate connectivity and validity requirements. See [Data sources & attribution](/docs/data-sources/#connectivity-coverage-and-freshness) for their coverage and freshness checks.

## Continue with a task

- [Build and follow a route](/docs/route-planning/) to apply these concepts to waypoints and timing.
- [Read flight instruments and set QNH](/docs/flight-instruments/) to inspect the actual speed, altitude and GPS sources.
- [Download and manage offline maps](/docs/offline-maps/) to verify coverage independently of the network.
