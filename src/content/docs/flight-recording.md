---
title: 'Record, review and export flights'
description: 'Prepare automatic recording, edit local flight records and share a GPX track.'
order: 22
reviewedAt: '2026-11-29'
---

Flight recording runs locally in the Android app. It stores position and selected flight and engine telemetry; radio fields are excluded. Flight records are not available in the web build.

## Prepare automatic recording

1. Choose the correct [pilot and aircraft](/docs/profiles/) before the flight so new records have the intended association.
2. Check location access, current GPS position, free storage and any external telemetry connection you intend to record.
3. In **Settings → Units and limits**, review the speed threshold used to distinguish inactive and flying states for the selected aircraft.
4. Keep the app running. Flight detection uses available IAS or fallback GPS speed, and starts and ends flight tracking automatically.
5. Tap the flight-time widget to inspect takeoff time, elapsed time and accumulated distance.

Selected telemetry can also be recorded while the app runs outside an active flight, without a flight association. A short GPS outage has a 30-second flight-state grace period; longer outages can affect record boundaries.

## Review and edit a record

1. After landing, open the map menu and choose **Flight Records**.
2. Expand the relevant flight to inspect available altitude, speed, ascent, descent and distance statistics.
3. Use pilot and aircraft filters to find a particular record.
4. Select **Edit Flight** at the bottom of the expanded record to change its name, pilot, aircraft or notes, then save and check the result.
5. Select **Alert history** in the expanded record to inspect recorded alerts where present. For active and completed alerts in the current session, use [system status](/docs/system-status/).

Deleting a flight also removes its associated telemetry and statistics. Read the deletion confirmation before proceeding.

## Export a GPX track

1. Open **Menu → Flight Records** and expand the intended flight.
2. At the bottom of the expanded card, select **Share GPX**, beside **Edit Flight**.
3. Wait for track generation. In the Android share sheet, choose an app or file destination offered by your device and complete that app's save or share flow.
4. Open the resulting `.gpx` file in your chosen viewer. Check the flight name, track, timestamps and available altitude before relying on the export.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-flight-recording">
    <a class="docs-shot-light" href="/assets/docs/flight-recording-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/flight-recording-light.webp" alt="Expanded synthetic practice flight record with demo pilot and aircraft, Alert history, Edit Flight and Share GPX" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/flight-recording-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/flight-recording-dark.webp" alt="Expanded synthetic practice flight record with demo pilot and aircraft, Alert history, Edit Flight and Share GPX" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Synthetic documentation fixture with a public practice track, not a recorded flight. Pilot and aircraft names are fictitious.</figcaption>
  </figure>
</div>

If the app reports that there are no telemetry records, that flight has no data available for this export. If sharing fails, read the error and check the selected destination app before retrying. Cancelling the share sheet does not save the track elsewhere automatically.

GPX includes available coordinates, timestamps and altitude; it does not export the complete engine telemetry database. Inspect tracks for personal information before sharing.

## Background operation and interruptions

Grant the location access required by Android for your intended background use, and check device power management. Background positioning remains subject to operating-system restrictions; force-stop or process termination can stop recording.

After an interrupted flight, the next app start closes the unfinished record using its last stored telemetry timestamp and calculates available statistics. This repairs the record boundary; it cannot recreate missing track data. If a record is absent, check filters, flight detection, permissions and whether the app was actually running.

## Continue with a related task

- [Review logbook totals](/docs/profiles/) — enter earlier hours and counts.
- [Inspect session alerts](/docs/system-status/) — compare current events with recorded flight alerts.
