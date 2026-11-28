---
title: 'Hardware architecture'
description: 'Explore the proposed STORK hardware architecture: STM32 sensor modules, DroneCAN networking and an ESP32 gateway under development.'
order: 4
---

The planned ecosystem uses STM32-based sensor modules on DroneCAN, connected through an ESP32 gateway to the Android app over Wi-Fi or USB.

## Planned modules

- Airspeed: differential-pressure sensing and IAS reporting.
- Airpressure: pressure sensing for altitude computation with QNH.
- Analog engine monitoring: analog, pulse, RPM, thermocouple and manifold-pressure inputs.
- KRT2 Remote: radio-control integration concept.
- ESP32 Gateway: CAN-to-network bridge.

**Status:** This describes an architecture under development. Hardware design files, electrical specifications, pinouts and manufacturing packages are not yet published here.
