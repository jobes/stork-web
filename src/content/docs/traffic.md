---
title: 'Traffic & collision awareness'
description: 'Connect OGN, PureTrack or a local GDL90 source, interpret traffic targets and troubleshoot missing reports.'
order: 3
reviewedAt: '2026-11-29'
---

Use this guide to connect a traffic source on the ground and understand what STORK displays. Traffic and visual advisories supplement lookout; an empty map does not establish that the airspace is clear.

## Before you start

- Use a working Android development build and check your own position fix.
- For OGN or PureTrack, have an internet connection. PureTrack also requires an account with access to its traffic service.
- For GDL90, have a compatible sender and a local network path that can deliver its UDP messages to your device. Follow the sender's own connection instructions.

Open the map menu, choose **Settings**, then **Traffic and alerts**. The page contains source switches, display filters and collision-awareness settings.

## Connect a source

### Open Glider Network (OGN)

1. In **Traffic and alerts**, turn on **Enable OGN**.
2. Return to the map and browse your area. Reports depend on network coverage and the area being viewed.
3. If a traffic-source status warning appears, open the map status indicator for details and check your internet connection.

Receiving OGN traffic does not require a PureTrack login. Aircraft identification and registration details come from the [OGN Device Database](https://ddb.glidernet.org/), separately from position reports.

**Position sharing is separate:** review the selected aircraft's OGN identity and sharing settings before use. STORK can transmit your position in flight when sharing is configured and usable GPS data is available. Do not enter another aircraft's identity.

### PureTrack

1. In **Traffic and alerts**, enable PureTrack.
2. Enter your **Username / Email** and **Password**, then select **Log In**.
3. Check that the authentication status becomes **Connected**, then return to the map.
4. If **Session Expired (Re-authentication required)** appears, log in again. For **Authentication Error**, check your account access, credentials and internet connection.

Connected authentication alone does not establish complete traffic coverage. Check [PureTrack](https://puretrack.io/) for its current service and account requirements.

### Local GDL90 receiver

1. Connect the phone or tablet to the sender's network, or configure another local connection according to its documentation. Enable the sender's GDL90 output if required.
2. Turn on **Enable GDL90 Receiver** in STORK.
3. Check **Bind IP Address** and **UDP Port**. The defaults are `0.0.0.0` and `4000`. The bind address selects a local listening interface; it is not the receiver's remote address. Match the UDP port to the sender's output.
4. Submit each edited field using the keyboard's enter/done action so the value is applied.
5. Check **Receiver Status**. **Active** indicates a recently decoded GDL90 message; **Inactive (No signal)** means no recent message has been received. Active does not mean that an aircraft target is present.
6. Review **Target Expiry Timeout**, which removes targets after their reports stop arriving. Longer expiry can leave older information visible for longer.

GDL90 is a format, not a central traffic provider. Compatibility depends on the sender and its configuration; support does not establish testing with every receiver. GDL90 ownship messages are not used here as a navigation GPS source. The local connection can work without internet, but a sender may itself depend on online data.

## Read the traffic display

| Display element                               | Meaning                                                                                                     |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Aircraft symbol and direction                 | Reported aircraft category and track, when available.                                                       |
| Moving or stationary styling                  | A distinction based on reported speed; it is not independent confirmation of takeoff or landing.            |
| Projected position / uncertainty graphic      | An estimate based on report age and movement, not an observed future position.                              |
| Red threat target and relative-altitude label | A predicted proximity condition under the configured settings. Colour alone is not a separation assessment. |

Tap a traffic target to inspect available identification, altitude, speed, vertical speed, source and report age. Where a tap produces a selection list, select the intended aircraft. Some fields may be unavailable. Reports from multiple sources can be merged when the aircraft can be identified consistently.

## Filters and visual advisories

| Setting                                | What it changes                                                                           |
| -------------------------------------- | ----------------------------------------------------------------------------------------- |
| Horizontal distance filter             | Limits displayed targets by distance from your aircraft.                                  |
| Vertical distance filter               | Limits displayed targets by altitude difference. Check the displayed units.               |
| Hidden Aircraft                        | Hides selected aircraft IDs. Remove an entry or use **Clear all hidden** to restore them. |
| Collision Avoidance System (CAS)       | Enables the app's predicted-proximity evaluation and visual advisories.                   |
| Lookahead Time                         | How far ahead the prediction evaluates movement.                                          |
| Horizontal / Vertical Warning Distance | Separation thresholds used in predicted-proximity evaluation.                             |

Review these settings on the ground. Filters and hidden IDs can suppress targets; prediction settings change which conditions generate advisories. No threshold provides guaranteed separation, and this guide does not prescribe aircraft-specific values. Advisories are visual; do not assume an audible alert.

## If no traffic appears

| Symptom                              | What to check                                                                                                                             |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Nothing from any source              | Confirm enabled sources, your position, the map area, distance filters and **Hidden Aircraft**. There may also be no reports in coverage. |
| OGN source warning                   | Check internet access and the explanation in the map status indicator.                                                                    |
| PureTrack login fails or expires     | Check credentials and account access, then log in again when required.                                                                    |
| GDL90 stays inactive                 | Check sender output, local network reachability, bind address and matching UDP port. Confirm edited fields were submitted.                |
| GDL90 is active but the map is empty | Incoming messages may contain no traffic targets; review filters and the sender's actual reception.                                       |
| A target disappears or looks old     | Inspect report age, source continuity and GDL90 expiry. Do not treat a predicted position as a fresh report.                              |

## Limitations and related guidance

Traffic may be incomplete, delayed or wrong. Not every aircraft broadcasts compatible data, and a receiver or internet feed may miss reports. Predictions depend on uncertain movement and altitude data. The absence of a warning does not establish safe separation.

Read [Safety & limitations](/docs/safety/), [traffic data sources](/docs/data-sources/#traffic) and the [traffic capability reference](/docs/features/#traffic-and-visual-advisories).

<details>
  <summary>Implementation references</summary>

Reviewed against [traffic settings](https://github.com/jobes/stork/blob/330c6e296a84e876f51f6668c9e9ac06c45b5f9e/lib/features/settings/presentation/pages/traffic_settings_page.dart), [GDL90 controls](https://github.com/jobes/stork/blob/330c6e296a84e876f51f6668c9e9ac06c45b5f9e/lib/features/settings/presentation/widgets/gdl90_settings_card.dart), [PureTrack controls](https://github.com/jobes/stork/blob/330c6e296a84e876f51f6668c9e9ac06c45b5f9e/lib/features/settings/presentation/widgets/puretrack_settings_card.dart), [English labels](https://github.com/jobes/stork/blob/330c6e296a84e876f51f6668c9e9ac06c45b5f9e/lib/l10n/app_en.arb), [traffic implementation notes](https://github.com/jobes/stork/blob/330c6e296a84e876f51f6668c9e9ac06c45b5f9e/documentation/features/traffic.md) and [prediction notes](https://github.com/jobes/stork/blob/330c6e296a84e876f51f6668c9e9ac06c45b5f9e/documentation/features/collision-avoidance-system.md).

</details>
