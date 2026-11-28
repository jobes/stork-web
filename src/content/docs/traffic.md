---
title: 'Traffic & collision awareness'
description: 'Understand STORK traffic inputs, connection requirements, collision-awareness settings and the limits of traffic coverage and predictions.'
order: 3
---

STORK includes traffic settings for [Open Glider Network (OGN)](https://www.glidernet.org/), [PureTrack](https://puretrack.io/) and local GDL90/UDP reception workflows, alongside configurable traffic filtering and collision prediction.

Aircraft identification and registration details use the [OGN Device Database](https://ddb.glidernet.org/). GDL90 traffic comes from your connected receiver; GDL90 is a data format rather than a central provider.

## Configurable parameters

- Horizontal distance filtering.
- Vertical distance filtering.
- Collision prediction lookahead.
- Horizontal and vertical warning thresholds.

## Limitations

Traffic sources may be incomplete, delayed or unavailable. Not every aircraft broadcasts a compatible position signal. Collision warnings are supplemental situational awareness only and must never be treated as a guarantee of separation.
