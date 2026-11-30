---
title: 'Build and follow a route'
description: 'Add and reorder waypoints, set departure time, start navigation and interpret arrival estimates.'
order: 13
reviewedAt: '2026-11-30'
---

Build one ordered route from airports, places, saved points or map coordinates. Route state is retained locally between app starts.

## Before you start

Obtain a usable position fix. Choose the correct [aircraft profile](/docs/profiles/) and check its cruising speed; route planning uses this as planned true airspeed (TAS). Download [offline coverage](/docs/offline-maps/) if needed.

## Create and edit the route

1. Tap an airport, town, saved place or coordinate on the map, or locate it through [search](/docs/map-search/).
2. Choose **Add point to navigation**. Repeat in your intended travel order.
3. Open the map menu and choose **Route**. Check the waypoint sequence and destination.
4. Use the waypoint list's drag handles to reorder points. Open **Waypoint actions** to inspect **Point details** or **Remove point**. Use **Undo** in the removal message if necessary.
5. To replace the whole plan, open **Route actions**, choose **Clear route** and review the confirmation.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-route-waypoint-actions">
    <a class="docs-shot-light" href="/assets/docs/route-waypoint-actions-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/route-waypoint-actions-light.webp" alt="Two-point practice route with drag handles and a three-dot actions button beside each waypoint" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/route-waypoint-actions-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/route-waypoint-actions-dark.webp" alt="Route waypoint menu showing Point details and Remove point beside the two-point practice route" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Open a waypoint's three-dot button for Point details or Remove point. The dark example shows the menu open. Demonstration data.</figcaption>
  </figure>
</div>

## Set planning time and altitude

On the ground, select **Planned departure** on the Route page. Choose Now, a quick offset or a day and time within the supported four-day horizon. The picker uses local time; forecast passage times and ETA displays are marked UTC. Clearing the last point also clears the planned departure.

Set the aircraft's default forecast altitude in its profile. To override a waypoint, tap its altitude chip in the Route list. See [route weather](/docs/route-weather/) to inspect conditions at the resulting passage times.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-route-planned-departure">
    <a class="docs-shot-light" href="/assets/docs/route-planned-departure-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/route-planned-departure-light.webp" alt="Departure time dialog with local time, UTC preview, date shortcuts and destination ETA" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/route-planned-departure-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/route-planned-departure-dark.webp" alt="Departure time dialog with local time, UTC preview, date shortcuts and destination ETA" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Planned departure in local time with UTC arrival preview. Example route and times.</figcaption>
  </figure>
  <figure class="docs-screenshot" id="docs-route-waypoint-altitude">
    <a class="docs-shot-light" href="/assets/docs/route-waypoint-altitude-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/route-waypoint-altitude-light.webp" alt="Forecast altitude selector with default and custom altitude, ft AMSL reference, Save and Cancel" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/route-waypoint-altitude-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/route-waypoint-altitude-dark.webp" alt="Forecast altitude selector with default and custom altitude, ft AMSL reference, Save and Cancel" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Waypoint forecast altitude in ft AMSL. Demonstration data.</figcaption>
  </figure>
</div>

## Follow the route

1. On the Route page, select **Start** when navigation is stopped. If location is missing, resolve **Waiting for GPS fix…** before relying on progress information.
2. Return to the map and use the GPS button to follow your aircraft. Camera following and route navigation are separate controls; see [Aviation map](/docs/aviation-map/#4-return-to-your-position).
3. Read the navigation widget for time remaining to the next point and destination. Open navigation details or the Route page for distances, ETA, ETE and timing sources.
4. Review automatic waypoint advancement as you pass points. Advancement uses the app's GPS time-to-waypoint criterion, so check which point is now next.
5. Select **Stop** on the Route page to stop route progress tracking.

Usable forecast winds adjust arrival estimates. Without them, estimates use GPS progress in flight or the aircraft planning speed on the ground. If model wind prevents forward progress at the estimated TAS, ETA can be unavailable. A timing estimate does not establish route feasibility.

## Open the plan in Windy

Use **Weather in Windy** on the Route page to open the route in the external planner. This leaves STORK and depends on the external service.

## If progress looks wrong

Check the next point, waypoint order, current position, selected aircraft speed, departure time and forecast availability. Stopping camera follow does not stop GPS reception or navigation. Correct the plan on the ground before using it.

## Continue with a related task

- [Plan with route forecasts](/docs/route-weather/) — inspect conditions at your planned passage times.
- [Verify offline coverage](/docs/offline-maps/) — prepare the route area.
- [Navigation concepts](/docs/navigation/) — understand timing and source differences.
