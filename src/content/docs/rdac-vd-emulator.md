---
title: 'RDAC VD Emulator setup'
description: 'Install the Bridge RDAC VD Emulator firmware, connect its output and configure the five NPY lookup tables.'
order: 30
reviewedAt: '2026-12-11'
---

RDAC VD Emulator receives engine and fuel data from DroneCAN and sends RDAC VD serial frames to a Stratomaster Enigma instrument.

This guide covers the published **firmware 0.1**, whose README identifies software/hardware version 0.1 and the **STM32G0B1CEU6** target. The Bridge hardware remains **in development**. Validate the complete setup on the bench.

## Files and equipment

Download the application image and expand **Configuration files (5)** under RDAC VD Emulator on [Downloads](/downloads/#dronecan-bridge). You need the Bridge, a regulated 5 V supply, a suitable DroneCAN connection and input source, the receiving instrument and a programmer for a fresh board.

Use the [Bridge hardware guide](/docs/dronecan-bridge/) to identify connector contacts and switch settings. The firmware and the five tables are pinned to the same repository snapshot on Downloads.

## Signal path and supported data

**DroneCAN engine/fuel source → DroneCAN Bridge → OUT0 RDAC VD output → Stratomaster Enigma.**

The firmware receives `uavcan.equipment.ice.reciprocating.Status` (1120) and `uavcan.equipment.ice.FuelTankStatus` (1129). It maps RPM, CHT1/2, EGT1/2, oil temperature, oil pressure and fuel level. Ambient temperature and fuel flow are not mapped. There is no ECU/source filtering; use an unambiguous engine data source.

RDAC output stays silent until a valid engine sample arrives. Fuel-only updates cannot start output and cannot cause an expired engine sample to be retransmitted; the default engine timeout is 3,000 ms. Fuel volume itself is held until the next matching tank update, without a separate fuel timeout.

## Wiring the output

| Bridge contact           | Connection                                          |
| ------------------------ | --------------------------------------------------- |
| CN2.5 / OUT0             | RDAC VD signal to the receiver                      |
| CN3.1 / GND              | Receiver signal ground                              |
| CN3.2 / VPU              | Suitable external pull-up supply, referenced to GND |
| DIP switch U2, section 1 | Enables the onboard 10 kΩ OUT0 pull-up to VPU        |

OUT0 is **open-drain**, not an RS-232 output or a directly driven 3.3 V UART. Use an external pull-up or the enabled onboard pull-up. Select a voltage suitable for both the receiving instrument and the Bridge signal path; no tested board-level maximum is established. Verify polarity and levels before connecting equipment.

Serial output is **1250 baud, 8N1**, with a 15 ms gap after each frame. The firmware compensates for the inverting output transistor so the line idles high with a low start bit.

<figure class="docs-screenshot">
  <a href="/assets/hardware/dronecan-bridge/schematic-signal_output.png" aria-label="Enlarge: Bridge open-drain output schematic used for the RDAC VD signal">
    <img src="/assets/hardware/dronecan-bridge/schematic-signal_output.png" alt="Bridge open-drain output schematic used for the RDAC VD signal" width="4096" height="2915" loading="lazy" decoding="async" />
  </a>
  <figcaption>OUT0 uses the open-drain stage on sheet 7. The RDAC VD connection is CN2.5; section 1 of DIP switch U2 enables its 10 kΩ pull-up to the external VPU reference at CN3.2. Use CN3.1 as the receiver signal ground.</figcaption>
</figure>

## Firmware installation

For an unprogrammed board, build the **512 KB CE bootloader**, using the upstream `Debug-CE` preset. The default CC bootloader targets different flash geometry. On a fresh device with default bank mapping, the bootloader starts at `0x08000000` and the application at `0x08004000`.

Follow the exact commands and memory-map requirements in the [firmware build and flashing instructions](https://github.com/jobes/dronecan-firmwares/blob/edb95377f32e1cdcc40a5ce5a369cfa39e971439/firmware/dronecan_stm32_rdacvdemulator/README.md#first-flash-and-subsequent-updates). The downloadable `.bin` is an application image, not a combined bootloader image.

For subsequent updates, the upstream instructions describe DroneCAN GUI Tool with a dynamic node ID allocator. Back up parameters and node files before updating. OTA, rollback and preservation of files and parameters still require regression checks on the actual device. Older DFS2 file storage requires explicit backup and migration to DFS3; follow the upstream storage instructions rather than assuming automatic migration.

## Configuration tables

All five lookup references default to empty and must be configured. Downloading or uploading the files alone does not set these parameters.

1. Download all five `.npy` files from the firmware's **Configuration files (5)** block.
2. Upload them to the node through its DroneCAN file services, preserving the filenames. Complete/commit each upload and verify it by reading it back. See [node file management](/docs/dronecan-files/).
3. Set the following parameters using a compatible DroneCAN parameter client. The reference syntax is `filename.npy:lookup_column:raw_column`.
4. Check `fuel_tank_id` (0–255, default 0) against the intended source tank.
5. Save parameters with **ExecuteOpcode SAVE** so the references survive a restart.
6. Restart and verify each channel against known input values and the receiving instrument's configuration.

| Parameter   | Value for the supplied file           | Input unit |
| ----------- | ------------------------------------- | ---------- |
| `rdac_cht`  | `NTC_VDO_150.npy:temp:rdac_value`     | K          |
| `rdac_egt`  | `EGT.npy:temp:rdac_value`             | K          |
| `rdac_oilp` | `OIL_PRESSURE_VDO.npy:kpa:rdac_value` | kPa        |
| `rdac_oilt` | `OIL_NTC_VDO_150.npy:temp:rdac_value` | K          |
| `rdac_fuel` | `FUEL_LEVEL.npy:cm3:rdac_value`       | cm³        |

The files are structured NumPy lookup tables, not general instrument profiles. Their column names were checked against the supplied files. Inputs use original DroneCAN units; the firmware does not convert Celsius, bar or litres. RPM uses its own conversion and has no lookup-table parameter.

Verify the supplied curves against the receiving instrument, sensor configuration and fuel-tank calibration. In particular, the supplied fuel table must not be assumed correct for every tank.

## Verify tables with STORK Generator

Use the [STORK DroneCAN Generator](/docs/dronecan-generator/) to send known engine and fuel values through the Bridge and compare them with the readings displayed by the Stratomaster Enigma. This helps check and adjust the example lookup tables for your sensors and the receiving instrument's configuration.

Perform this check on an isolated bench network with competing engine/fuel data sources stopped. You need a connected gateway and an allocated, non-anonymous STORK node ID.

1. Open **Settings → Instruments and connection → Open DroneCAN tools → Generator**.
2. Select **Engine status (1120)**. Set known RPM, oil pressure and oil temperature values, and add two cylinders with known CHT and EGT values. Use the complete Engine status message, which carries the sensor fields consumed by this firmware.
3. Choose a **1000 ms** interval and **Start repeating**. Keep the engine stream running while testing fuel so the Bridge continues to receive fresh engine samples.
4. Use **Add message** to create a **Fuel tank status (1129)** message. Set a known fuel volume and a tank ID matching the Bridge's `fuel_tank_id`, then start its repeat stream.
5. Compare the active values entered in STORK with the corresponding readings on the Enigma. Account for the units shown by each interface: Engine status temperature inputs are in °C and are encoded in kelvins; oil pressure is in kPa and fuel volume is in cm³. The NPY temperature tables use kelvins.
6. Change one value at a time and choose **Apply values** to update the active repeating payload. Check several points across the intended range, including table endpoints and values between them. The generator's technical details describe the edited draft; apply changes before treating them as the values being sent.
7. Record the input value and receiver reading. If they differ, check units, the receiver's sensor settings and the relevant table's lookup/raw columns. Adjust that table, upload and commit it again, and repeat the comparison. RPM has no lookup table and can be checked separately.
8. Check the saved configuration after restarting the Bridge. When finished, choose **Stop all** in STORK; returning to the map does not stop repeating messages.

The generator's sent counter confirms acceptance by the gateway socket, not reception by the Bridge or Enigma. Verify the result on the receiving instrument. [Messages](/docs/dronecan-messages/) and [Graphs](/docs/dronecan-graphs/) can help inspect test traffic only when the gateway actually forwards it back to STORK.

## Verification and troubleshooting

- Check RPM, both CHT and EGT channels, oil temperature, oil pressure and fuel level with known inputs.
- Stop engine messages and verify that later fuel updates do not retransmit stale engine data.
- Check operation after a restart and after replacing a table or changing its parameter reference.
- Missing/invalid tables, columns or references produce unavailable values (`0xFFFF`) and a critical node-health indication. Out-of-range values are clamped to the nearest table endpoint and flagged.
- Lookup faults latch diagnostic bits until restart. A corrected table may already produce valid readings before those diagnostics clear; restart and recheck.
- Verify the physical OUT0 waveform, pull-up and polarity with an oscilloscope or logic analyzer.

Host tests do not establish device-level compatibility, accuracy or flight approval. See the [upstream wiring and operation reference](https://github.com/jobes/dronecan-firmwares/blob/edb95377f32e1cdcc40a5ce5a369cfa39e971439/firmware/dronecan_stm32_rdacvdemulator/docs/RDAC_VD.md) for the source guidance.
