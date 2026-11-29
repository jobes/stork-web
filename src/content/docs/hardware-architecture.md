---
title: 'Hardware architecture'
description: 'Explore the proposed STORK hardware architecture: STM32 sensor modules, DroneCAN networking and a DroneCAN Gateway under development.'
order: 4
---

The ecosystem in development uses STM32-based sensor modules on DroneCAN. The DroneCAN Bus provides data connections and distributes power to connected modules. The DroneCAN Gateway connects a tablet or phone running the STORK app to this network over Wi-Fi or USB. For example, the intended airspeed data path is pressure measurement → DroneCAN → DroneCAN Gateway → STORK app on a tablet or phone.

**Development status:** Airspeed, DroneCAN Gateway and DroneCAN Bridge are in development; all other modules are planned. The descriptions below explain their intended roles. This site does not provide build-ready hardware packages, verified hardware revisions or module test reports. An “In development” label does not establish that a working prototype has been validated.

## Hardware modules

### DroneCAN Bus

The intended role is to provide DroneCAN data connections and distribute power to connected modules. Power is distributed alongside the data connections; voltage levels, current limits, connectors and protection remain to be documented and validated.

### DroneCAN Gateway

The intended role is to connect a tablet or phone running the STORK app to the DroneCAN network over Wi-Fi or USB, using Cannelloni-compatible transport. The gateway is also intended to supply power to the tablet through USB. Power ratings, USB charging behavior, compatible tablets and simultaneous data-and-power operation remain to be documented and validated. Connection setup, electrical interfaces and transport behavior require gateway-specific documentation and testing.

### GPS

A planned module for GPS positioning data. Receiver hardware, output data and communication interfaces remain to be defined.

### Airspeed

The intended role is differential-pressure sensing and indicated airspeed reporting over DroneCAN. Measurement range, low-speed accuracy and calibration are not specified here; they require published validation results.

### Airpressure

The intended role is barometric pressure measurement over DroneCAN, with altitude calculated in the app using QNH. Sensor accuracy and environmental limits require validation before publication as hardware specifications.

### Compass

A planned module for heading data. Sensing hardware, calibration and communication interfaces remain to be defined.

### DroneCAN Analog

The intended role is to acquire analog measurements and make them available over DroneCAN. Input ranges, channel counts, input protection and calibration remain to be documented and validated.

### DroneCAN Bridge

The intended role is to connect other devices and networks to DroneCAN. This module provides the device and network integration side of the system; the DroneCAN Gateway provides the connection to the tablet or phone running STORK. Supported devices, networks and electrical interfaces will be documented as development progresses.

### ADS-L Radio

A planned ADS-L radio module. Its technical scope, supported operation and interfaces remain to be defined.

### Black Box

A planned hardware device for recording flight data. Recorded inputs, storage and export interfaces remain to be defined. This concept is separate from the STORK app's flight logging.

### Bluetooth Audio Mixer

A planned device for mixing audio with Bluetooth connectivity. Audio routing, supported Bluetooth modes and connected equipment remain to be defined.

## App support and hardware validation

The [STORK application repository](https://github.com/jobes/stork) documents DroneCAN telemetry over Cannelloni, including airspeed, engine and radio-related functionality. App protocol support does not establish availability, compatibility or certification of a physical module.

## Evidence for a hardware release

Each module needs a documented revision, electrical specifications and pinout, test results and limitations, and links to the corresponding design files and firmware before it can be presented here as a build-ready release. These materials are not yet published on this site; no release date is committed here.

See the [development roadmap](/docs/roadmap/) for the project overview and [contributing guide](/docs/contributing/) to help review the concepts and documentation.
