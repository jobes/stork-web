---
title: 'Hardware architecture'
description: 'Explore the proposed STORK hardware architecture: STM32 sensor modules, DroneCAN networking and a DroneCAN Gateway under development.'
order: 4
reviewedAt: '2026-12-11'
---

The proposed ecosystem would use STM32-based sensor modules on DroneCAN, with a bus for data and module power and a gateway to the STORK app over Wi-Fi or USB.

The hardware ecosystem is under development. See the module statuses below and the [hardware catalog](/hardware/) for individual devices. Published firmware and editable hardware projects are listed on the [Downloads page](/downloads/). Available development files do not mean that a module is ready for installation.

## Proposed data and power paths

<figure class="docs-hardware-diagram">
  <div class="docs-hardware-inputs">
    <div><strong>Sensor modules</strong><span>Measurements over DroneCAN</span></div>
    <div><strong>DroneCAN Bridge</strong><span>Other devices and networks</span></div>
  </div>
  <p class="docs-diagram-link">DroneCAN data through the bus</p>
  <div class="docs-hardware-node"><strong>DroneCAN Gateway</strong><span>Intended connection to the app</span></div>
  <p class="docs-diagram-link">Wi-Fi or USB data</p>
  <div class="docs-hardware-node"><strong>Phone or tablet running STORK</strong><span>Display and app-side processing</span></div>
  <figcaption>Proposed topology. The bus would distribute module power; the gateway would supply tablet power over USB. Ratings, protection and simultaneous USB data and charging need validation.</figcaption>
</figure>

## Hardware modules

STORK_HARDWARE_STATUS

### DroneCAN Bus

**Proposed role:** Provides data connections and distributes module power.

**Needs validation:** Voltage, current limits, connectors and protection.

### DroneCAN Gateway

**Proposed role:** Connects the app to DroneCAN over Wi-Fi or USB using Cannelloni-compatible transport, and supplies tablet power over USB.

**Needs validation:** Power ratings, charging, tablet compatibility, simultaneous data and power, electrical interfaces and connection behaviour.

### GPS

**Proposed role:** Supplies GPS position. **To define:** Receiver, output data and interfaces.

### Airspeed

Measures the pressure difference between the pitot and static ports and reports indicated airspeed over DroneCAN.

See the [module overview](/hardware/dronecan-airspeed/) for the board and main specifications, or the [setup and calibration guide](/docs/dronecan-airspeed/) for sensor compatibility, wiring and configuration.

**Needs validation:** Measurement range, low-speed accuracy and calibration.

### Airpressure

**Proposed role:** Reports barometric pressure for app-side altitude calculation using QNH.

**Needs validation:** Sensor accuracy and environmental limits.

### Compass

**Proposed role:** Supplies heading data. **To define:** Sensor, calibration and interfaces.

### DroneCAN Analog

**Proposed role:** Makes analog measurements available over DroneCAN.

**Needs validation:** Input ranges, channel count, protection and calibration.

### DroneCAN Bridge

A shared hardware platform with an isolated DroneCAN connection, a second CAN interface, two RS-232 channels, RS-485, four conditioned digital inputs and six open-drain outputs. The installed firmware determines its function.

RDAC VD Emulator firmware and its configuration tables are available. RDAC VD Receiver and KRT2 Radio firmware are in preparation. Hardware remains **in development**.

See the [Bridge overview and firmware options](/hardware/dronecan-bridge/), [hardware setup guide](/docs/dronecan-bridge/) and [RDAC VD Emulator setup](/docs/rdac-vd-emulator/).

### ADS-L Radio

**Proposed role:** An ADS-L radio concept. **To define:** Technical scope, operation and interfaces.

### Black Box

**Proposed role:** A hardware flight recorder, separate from the app's flight logging. **To define:** Inputs, storage and export interfaces.

### Bluetooth Audio Mixer

**Proposed role:** Mixes audio with Bluetooth connectivity. **To define:** Routing, Bluetooth modes and supported equipment.

## App support and hardware validation

The [STORK application repository](https://github.com/jobes/stork) documents DroneCAN telemetry over Cannelloni, including airspeed, engine and radio-related functionality. App protocol support does not establish availability, compatibility or certification of a physical module.

## Evidence for a hardware release

Before a module can be listed as build-ready, it needs:

- A documented revision, electrical specifications and pinout.
- Published test results and operating limitations.
- Corresponding design files and firmware.

Development files and setup instructions alone do not establish a validated release. No release date is committed.

See the [development roadmap](/docs/roadmap/) for the project overview and [contributing guide](/docs/contributing/) to help review the concepts and documentation.
