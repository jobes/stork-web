---
title: 'DroneCAN Airspeed setup'
description: 'Connect and configure DroneCAN Airspeed, check sensor compatibility, calibrate readings and update firmware.'
order: 28
reviewedAt: '2026-12-06'
---

Use this guide to connect DroneCAN Airspeed, check its readings and calibrate the sensor. The module measures the pressure difference between the pitot and static ports and reports indicated airspeed over DroneCAN.

The module is **in development**. Perform initial setup and verification on the bench. Validated measurement accuracy, environmental limits and flight-test results are not published here.

## Supported versions and equipment

This guide covers **hardware 0.1 with firmware 0.1**, using the **XGZP6897D non-C ±2.5 kPa sensor**. Find matching firmware and the editable EasyEDA Pro hardware project on the [Downloads page](/downloads/#dronecan-airspeed).

- **Already programmed module:** follow the connection, telemetry and calibration steps below.
- **Unprogrammed board:** complete [initial flashing](#initial-flashing) first. This advanced procedure requires an SWD programmer and a matching bootloader.
- **Building from the hardware project:** check [sensor compatibility](#sensor-compatibility) before selecting components. The sensor shown in the schematic is a placeholder; choose a compatible sensor and matching firmware.

## What you need

- A module with a sensor and firmware matching the supported combination above.
- A current-limited 5 V power supply and a correctly wired CAN and power cable.
- A compatible DroneCAN adapter, a correctly terminated CAN bus and a dynamic node ID allocator, such as the one in DroneCAN GUI Tool.
- Pitot and static pressure tubing suitable for the installed sensor ports.
- For configuration through STORK, a compatible gateway and an established [gateway connection](/docs/gateway-connection/).

## Sensor compatibility

The EasyEDA Pro design uses **XGZP6897DC2.5HPDPN as a placeholder** for the pressure sensor at U5. It does not prescribe that exact sensor for every build. The assembled module and firmware 0.1 use **XGZP6897D-2.5-2.5KPA (non-C), ±2.5 kPa**.

Compatible pressure-range variants in this sensor family can be used as drop-in replacements on the board. Choose the maximum differential pressure to suit the aircraft’s maximum airspeed, with an appropriate margin. The pressure range determines the full-scale airspeed; confirm the same package, pinout, supply requirements and pressure-port arrangement when selecting a replacement.

**Match the firmware to the installed sensor.** Firmware 0.1 supports the non-C ±2.5 kPa sensor above. Other pressure ranges or DC variants need firmware adapted to that sensor; fitting the same board footprint does not make them compatible with firmware 0.1.

## Connect power, CAN and pressure tubing

Nominal input is **5 V**. The onboard regulator supplies 3.3 V to the microcontroller and sensor; the CAN transceiver uses both rails. Operating voltage tolerances and current limits have not been validated in this guide.

Keep power disconnected while wiring the module. For a newly assembled board, inspect component orientation and check the 5 V and 3.3 V rails for shorts to ground before first power-up. Measure both rails when powering that board for the first time.

### CAN and power connector U3

U3 is a four-pin JST-GH connector with 1.25 mm pitch. Pin numbering follows the schematic and the front PCB view below. Confirm the mating connector orientation and wire order before connecting power.

| Pin | Signal | Function                                 |
| --- | ------ | ---------------------------------------- |
| 1   | +5 V   | Supply input through the resettable fuse |
| 2   | CAN_L  | CAN low                                  |
| 3   | CAN_H  | CAN high                                 |
| 4   | GND    | Common ground                            |

The board has no onboard 120 Ω resistor across CAN_H and CAN_L. Provide termination at both physical ends of the CAN bus.

<figure class="docs-screenshot">
  <a href="/assets/hardware/dronecan-airspeed/pcb-front.png" aria-label="Enlarge the front board layout">
    <img src="/assets/hardware/dronecan-airspeed/pcb-front.png" alt="Front view of the board with U3 connector pins 1 to 4, CAN transceiver, regulator and microcontroller" width="1980" height="1206" loading="lazy" />
  </a>
  <figcaption>Front layout viewed from the component side. Use the numbered U3 pads to check connector orientation.</figcaption>
</figure>

### Pitot and static tubing

Connect pitot total pressure to P1 and static pressure to P2 according to the installed sensor markings. The firmware uses pressure magnitude, so reversed tubing can still produce a positive airspeed reading. Confirm the tubing connections independently before checking readings.

## Connect and check telemetry

### Bench check with DroneCAN GUI Tool

1. With power disconnected, finish connecting the CAN and power cable, bus termination and pressure tubing as described above. Connect the CAN bus to a compatible adapter.
2. In **DroneCAN GUI Tool**, connect to the adapter using **Classical CAN at 1 Mbit/s** and start its dynamic node ID allocator. The module needs an allocated network address before it can publish readings.
3. Switch on the module’s 5 V supply. In **DroneCAN GUI Tool**, look for `com.inskycore.dronecan_node.ias_sensor` and check its health and software version.
4. In **DroneCAN GUI Tool**, confirm reception of `IndicatedAirspeed` (1021). The default publication period is 50 ms, or 20 Hz. Speed is in m/s and variance in (m/s)².

### Inspect the module in STORK

Establish the [gateway connection](/docs/gateway-connection/) and keep a dynamic node ID allocator available on the CAN network. In **STORK**, open **Settings → Instruments and connection**, find the module by its node name and open its details. Check the software version and health using the [instrument management guide](/docs/instrument-management/). Continue with zero calibration below.

## Zero calibration

In STORK, open **Settings → Instruments and connection**, select the module by its node name and open **Configuration**. Edit and refresh parameters there; see [Read and change parameters](/docs/instrument-management/#read-and-change-parameters) for the controls. With a separate DroneCAN adapter, use the parameter editor in your DroneCAN configuration tool.

1. On the ground, apply equal pressure to both sensor ports and shield them from airflow. Do not trap different pressures by sealing the ports separately.
2. Set `airspeed_threshold_pa` to `0` so a threshold cannot hide a zero error.
3. Set `airspeed_calibrate` to `true`. The firmware collects samples for approximately three seconds, then clears the flag.
4. Read `airspeed_offset_pa` and check the settled IAS. A cancelled or failed calibration can retain the previous offset; the flag clearing alone does not prove success.
5. In STORK, select **Store all** and check the result. In another DroneCAN tool, use its parameter **SAVE** operation. Restart the module and verify that the offset was retained.

| Parameter               | Default | Purpose                                                       |
| ----------------------- | ------- | ------------------------------------------------------------- |
| `publish_period_ms`     | 50 ms   | Publication period, 10–1000 ms                                |
| `airspeed_offset_pa`    | 0 Pa    | Signed pressure zero offset, −4096 to +4096 Pa                |
| `airspeed_calibrate`    | false   | Trigger zero calibration; the trigger itself is not persisted |
| `airspeed_threshold_pa` | 0 Pa    | Zero-output threshold, 0–255 Pa                               |
| `airspeed_scale`        | 1.0     | IAS multiplier, 0–2                                           |

After zero calibration, use a known differential pressure within the sensor range to check response on the bench. At default scale, 100 Pa corresponds to approximately 12.8 m/s in the firmware calculation; this is a calculation check, not an accuracy specification.

## Subsequent firmware updates

With the matching bootloader already installed, the application supports updates over DroneCAN. Use the supplied application `.bin` and follow the [firmware update guide](/docs/firmware-updates/). Maintain stable power, an allocator and a working CAN connection. The bootloader is not updated over the bus.

After restart, verify node version, health, saved parameters and sensor response. Transfer completion alone does not prove that the image was accepted and is operating correctly. Retain SWD access for recovery.

## Troubleshooting

| Symptom                               | Check                                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| No node appears                       | Power rails, connector orientation, CAN bitrate, termination, bootloader and dynamic node ID allocator |
| Node appears without IAS              | Exact U5 variant, sensor supply, I²C wiring and expected address `0x6D`                                |
| Non-zero IAS with equal port pressure | Airflow, trapped pressure, zero offset and threshold setting                                           |
| Incorrect pressure-to-speed response  | Sensor pressure range, conversion factor, tubing and `airspeed_scale`                                  |
| Node does not return after an update  | Bootloader/update diagnostics, allocator and CAN link; use the documented SWD procedure for recovery   |

## Initial flashing

**Advanced: only for an unprogrammed board or documented SWD recovery.** An already programmed module does not need this step for normal setup or subsequent DroneCAN updates.

SWD is the programming interface used to install the bootloader and application directly on the microcontroller. You need a compatible SWD programmer and the firmware repository’s build tools.

### SWD programming pads U6

| Pad | Signal | Connection                          |
| --- | ------ | ----------------------------------- |
| 1   | 3V3    | Programmer voltage reference, VTref |
| 2   | SWCLK  | PA14 / BOOT0                        |
| 3   | SWDIO  | PA13                                |
| 4   | NRST   | PF2 / NRST                          |
| 5   | GND    | Programmer ground                   |

<figure class="docs-screenshot">
  <a href="/assets/hardware/dronecan-airspeed/pcb-back.png" aria-label="Enlarge the back board layout">
    <img src="/assets/hardware/dronecan-airspeed/pcb-back.png" alt="Back view of the board showing the pressure sensor and numbered programming pads 1 to 5" width="1980" height="1206" loading="lazy" />
  </a>
  <figcaption>Back layout viewed from the pressure sensor side, showing U5 and the U6 programming pads.</figcaption>
</figure>

### Install the bootloader and application

The file `dronecan_stm32_ias-0_1.bin` is the **application only**. It is linked at `0x08004000` and requires the matching STM32G0B1 bootloader at `0x08000000`. Do not write the application to the flash base: that would overwrite the bootloader.

For an unprogrammed board, build the bootloader from the [firmware source repository](https://github.com/jobes/dronecan-firmwares), using its toolchain and dependency instructions. From the repository root:

```bash wrap
cd firmware/dronecan_stm32_boot
cmake --preset Debug
cmake --build --preset Debug
cd ../..
arm-none-eabi-objcopy -O binary \
  firmware/dronecan_stm32_boot/build/Debug/dronecan_stm32_boot.elf boot.bin
```

Connect SWD and stable board power. With `st-flash` installed, write the bootloader and the downloaded application:

```bash wrap
st-flash --freq 240 write boot.bin 0x08000000
# Run from the directory containing the downloaded application image:
st-flash --freq 240 write dronecan_stm32_ias-0_1.bin 0x08004000
```

The bootloader binary is not included in the application download. Keep the matching source and bootloader build with your board records.

## Telemetry reference

Firmware 0.1 reads the non-C sensor register map and uses `AIRSPEED_RAW_PER_PA = 2048` to convert samples from the ±2.5 kPa sensor. A different pressure range needs its matching conversion factor; a DC variant needs a different driver.

The firmware uses `IAS = sqrt(2 × abs(Δp − offset) / 1.225) × scale`. It does not calculate true airspeed or apply altitude and temperature corrections. It stops publishing IAS after 200 ms without a fresh pressure sample. Reported variance is a firmware estimate, not a published validation result.

Firmware 0.1 does not publish `RawAirData` (1027). Support for DroneCAN alone does not establish compatibility with every consumer. Connecting to STORK also requires a compatible gateway; see [hardware architecture](/docs/hardware-architecture/) and [gateway connection](/docs/gateway-connection/).

## Schematic and sources

The schematic carries the internal sheet label P1 / V1.0. Use the hardware version listed on Downloads when selecting files; the sheet label is not the hardware version.

<figure class="docs-screenshot">
  <a href="/assets/hardware/dronecan-airspeed/schematic.png" aria-label="Enlarge the board schematic">
    <img src="/assets/hardware/dronecan-airspeed/schematic.png" alt="EasyEDA schematic for DroneCAN Airspeed, including power, CAN, STM32, SWD and the U5 sensor specified in the design" width="1920" height="1360" loading="lazy" />
  </a>
  <figcaption>Original schematic sheet P1 / V1.0. XGZP6897DC2.5HPDPN at U5 is a placeholder; select a compatible pressure-range variant and matching firmware as described above.</figcaption>
</figure>

Choose the matching hardware and firmware versions on the [Downloads page](/downloads/#dronecan-airspeed). The [source repository](https://github.com/jobes/dronecan-firmwares) contains the `dronecan_stm32_ias` application, shared DroneCAN code and STM32 board support. This guide follows the hardware 0.1 design, its accompanying hardware notes and firmware source; it does not replace electrical measurements or a validation report.

See [licensing and branding](/docs/licensing/) for the separate terms covering firmware, hardware design, documentation and third-party material.
