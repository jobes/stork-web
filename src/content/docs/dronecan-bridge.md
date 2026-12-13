---
title: 'DroneCAN Bridge setup'
description: 'Identify DroneCAN Bridge power, connector pinouts, DIP switches, programming requirements and firmware options.'
order: 29
reviewedAt: '2026-12-11'
---

DroneCAN Bridge is a shared hardware platform for connecting external equipment to DroneCAN. The installed firmware determines which interfaces and protocols are used. See the [module overview](/hardware/dronecan-bridge/) for board photos and firmware options.

The hardware is **in development**. Published design and firmware files do not establish a validated, certified or flight-approved module. Perform initial checks with a current-limited supply and connect one interface at a time.

## Available files and firmware

- **RDAC VD Emulator:** an application image and five configuration tables are available on [Downloads](/downloads/#dronecan-bridge). Follow the [firmware setup guide](/docs/rdac-vd-emulator/).
- **RDAC VD Receiver:** in preparation; no download or verified wiring guide is published here.
- **KRT2 Radio:** in preparation; no download or verified wiring guide is published here.
- **Hardware:** the editable EasyEDA Pro project, including the PCB layout and schematics, is available on [Downloads](/downloads/#dronecan-bridge).

These are separate firmware applications. A listed hardware interface does not mean every firmware implements a protocol on that interface.

## Power and ground separation

Supply **regulated 5 V through the DroneCAN JST-GH connector** (four contacts). Do not connect a 12 V or 24 V aircraft supply directly. The isolated DC/DC converter requires 4.75–5.25 V at its input after the fuse; the complete board's supply tolerance remains unqualified.

The DroneCAN side uses **canGND**. CAN2, serial interfaces, discrete I/O and SWD share **local GND**. Both power and CAN signalling cross an isolation barrier between these domains. The other interfaces are not individually isolated from one another.

Do not bypass that barrier through equipment grounds, cable shields or a debugger. Component isolation test ratings are not a certified board working-voltage rating.

**VPU at CN3.2 is an external pull-up reference**, relative to local GND. It neither powers the board nor provides a regulated output. Choose it for the connected receiver and enabled pull-ups.

<figure class="docs-screenshot">
  <a href="/assets/hardware/dronecan-bridge/schematic-dronecan.png" aria-label="Enlarge: Bridge power and isolated DroneCAN schematic">
    <img src="/assets/hardware/dronecan-bridge/schematic-dronecan.png" alt="Bridge power and isolated DroneCAN schematic" width="4096" height="2915" loading="lazy" decoding="async" />
  </a>
  <figcaption>Sheet 3: regulated power input, isolated DC/DC supply, CAN1 transceiver and local 3.3 V regulator. The drawing separates canGND from local GND.</figcaption>
</figure>

## Board orientation

<figure class="docs-screenshot">
  <a href="/assets/hardware/dronecan-bridge/board-bottom.jpg">
    <img src="/assets/hardware/dronecan-bridge/board-bottom.jpg" alt="Bottom side of Bridge with terminal blocks and DIP switch banks" width="1280" height="960" loading="lazy" />
  </a>
  <figcaption>Connection side. Identify connectors and footprint pin 1 in the hardware project before wiring; table order does not imply left-to-right order in this photograph.</figcaption>
</figure>

<figure class="docs-screenshot">
  <a href="/assets/hardware/dronecan-bridge/pcb-front.png" aria-label="Enlarge: Bridge top-layer PCB layout showing components and reference designators">
    <img src="/assets/hardware/dronecan-bridge/pcb-front.png" alt="Bridge top-layer PCB layout showing components and reference designators" width="737" height="608" loading="lazy" decoding="async" />
  </a>
  <figcaption>Top-layer layout viewed from the component side. Use the reference designators to locate the controller, power circuitry and communication interfaces.</figcaption>
</figure>

<figure class="docs-screenshot">
  <a href="/assets/hardware/dronecan-bridge/pcb-back.png" aria-label="Enlarge: Bridge bottom-layer PCB layout with mirrored labels for terminal blocks and DIP switches">
    <img src="/assets/hardware/dronecan-bridge/pcb-back.png" alt="Bridge bottom-layer PCB layout with mirrored labels for terminal blocks and DIP switches" width="737" height="608" loading="lazy" decoding="async" />
  </a>
  <figcaption>Bottom-layer layout viewed through the board from above. Labels are mirrored; this is not a direct underside view. Use footprint pin numbers and the photograph to establish connector and switch orientation.</figcaption>
</figure>

## Connectors

Pin numbers below are **footprint pin numbers**. Opposite-side views are mirrored. TX/RX names are from the Bridge's perspective: TX sends from the Bridge, RX receives into it.

<figure class="docs-screenshot">
  <a href="/assets/hardware/dronecan-bridge/schematic-mcu.png" aria-label="Enlarge: Bridge MCU schematic showing external connector signals and SWD pins">
    <img src="/assets/hardware/dronecan-bridge/schematic-mcu.png" alt="Bridge MCU schematic showing external connector signals and SWD pins" width="4096" height="2915" loading="lazy" decoding="async" />
  </a>
  <figcaption>Sheet 1: STM32 controller, connector signal names and U6 SWD programming connection. Match footprint pin numbers with the tables below.</figcaption>
</figure>

### U5 — DroneCAN and power

| Pin | Function                        |
| --- | ------------------------------- |
| 1   | Regulated +5 V input, before F1 |
| 2   | CAN1_H                          |
| 3   | CAN1_L                          |
| 4   | canGND                          |

### CN1 — RS-232 and RS-485

| Pin | Function   |
| --- | ---------- |
| 1   | RS232_RX_B |
| 2   | RS232_TX_A |
| 3   | RS232_RX_A |
| 4   | RS485_B    |
| 5   | RS485_A    |

### CN2 — digital inputs and OUT0

| Pin | Function |
| --- | -------- |
| 1   | IN0      |
| 2   | IN1      |
| 3   | IN2      |
| 4   | IN3      |
| 5   | OUT0     |

### CN3 — local ground, VPU, CAN2 and RS-232 B

| Pin | Function                       |
| --- | ------------------------------ |
| 1   | Local GND                      |
| 2   | External VPU pull-up reference |
| 3   | CAN2_L                         |
| 4   | CAN2_H                         |
| 5   | RS232_TX_B                     |

RS-232 B uses CN1.1 for RX and CN3.5 for TX. Both RS-232 channels use CN3.1 as signal ground.

### CN4 — remaining outputs

| Pin | Function |
| --- | -------- |
| 1   | OUT1     |
| 2   | OUT2     |
| 3   | OUT3     |
| 4   | OUT4     |
| 5   | OUT5     |

### U6 — SWD programming pads

| Pin | Function                          |
| --- | --------------------------------- |
| 1   | 3V3 target reference for debugger |
| 2   | SWCLK                             |
| 3   | SWDIO                             |
| 4   | NRST                              |
| 5   | Local GND                         |

U6.1 is not a 5 V power-input terminal. Use a debugger whose signal levels follow the target reference.

## DIP switches

Each package has four independent sections. Manufacturer section numbering is **1 = contacts 1–8, 2 = 2–7, 3 = 3–6, 4 = 4–5**. ON closes the contacts; use the fitted switch's ON marking to establish direction.

| Switch | Section 1    | Section 2                | Section 3                      | Section 4                      |
| ------ | ------------ | ------------------------ | ------------------------------ | ------------------------------ |
| U2     | OUT0 pull-up | OUT1 pull-up             | OUT2 pull-up                   | OUT3 pull-up                   |
| U7     | OUT4 pull-up | OUT5 pull-up             | CAN2 120 Ω termination         | Unused                         |
| U10    | IN3 pull-up  | IN2 pull-up              | IN1 pull-up                    | IN0 pull-up                    |
| U13    | Unused       | RS-485 120 Ω termination | RS-485 B bias to GND via 330 Ω | RS-485 A bias to 3V3 via 330 Ω |

All selectable I/O pull-ups are **10 kΩ to VPU**. Notice the reversed IN3-to-IN0 order on U10.

Enable termination only where required by the physical bus topology, normally at the two cable ends. **CAN1 has no onboard switchable termination**. Enable U13 sections 3 and 4 together where this node supplies RS-485 idle bias, taking existing bus bias into account. A/B names vary between manufacturers; compare electrical definitions before wiring.

## CAN2 and serial interface schematics

Use these drawings with the connector and DIP-switch tables above. The selected firmware determines how each interface is used.

<figure class="docs-screenshot">
  <a href="/assets/hardware/dronecan-bridge/schematic-can.png" aria-label="Enlarge: Second CAN interface schematic with protection and selectable termination">
    <img src="/assets/hardware/dronecan-bridge/schematic-can.png" alt="Second CAN interface schematic with protection and selectable termination" width="4096" height="2915" loading="lazy" decoding="async" />
  </a>
  <figcaption>Sheet 6: CAN2 transceiver, protection, common-mode choke and selectable termination. This port uses local GND; it is separate from the isolated CAN1 DroneCAN port.</figcaption>
</figure>

<figure class="docs-screenshot">
  <a href="/assets/hardware/dronecan-bridge/schematic-rs232-rs485.png" aria-label="Enlarge: Dual RS-232 and RS-485 schematic with termination and bias switches">
    <img src="/assets/hardware/dronecan-bridge/schematic-rs232-rs485.png" alt="Dual RS-232 and RS-485 schematic with termination and bias switches" width="4096" height="2915" loading="lazy" decoding="async" />
  </a>
  <figcaption>Sheet 5: two RS-232 channels and half-duplex RS-485. The RS-485 termination and bias network correspond to U13 switch settings.</figcaption>
</figure>

## Electrical limits and I/O

IN0–IN3 are conditioned digital inputs, not precision analog measurement inputs. OUT0–OUT5 are open-drain signal outputs: they pull to local GND when active and need a pull-up to obtain a high level. Power loads require an external driver.

<figure class="docs-screenshot">
  <a href="/assets/hardware/dronecan-bridge/schematic-signal_input.png" aria-label="Enlarge: Four conditioned digital input channels with selectable pull-ups">
    <img src="/assets/hardware/dronecan-bridge/schematic-signal_input.png" alt="Four conditioned digital input channels with selectable pull-ups" width="4096" height="2915" loading="lazy" decoding="async" />
  </a>
  <figcaption>Sheet 4: IN0–IN3 protection, divider and comparator conditioning, with pull-ups selected by U10. These are digital input paths.</figcaption>
</figure>

<figure class="docs-screenshot">
  <a href="/assets/hardware/dronecan-bridge/schematic-signal_output.png" aria-label="Enlarge: Six open-drain output channels and selectable pull-ups">
    <img src="/assets/hardware/dronecan-bridge/schematic-signal_output.png" alt="Six open-drain output channels and selectable pull-ups" width="4096" height="2915" loading="lazy" decoding="async" />
  </a>
  <figcaption>Sheet 7: OUT0–OUT5 MOSFET stages, TVS protection and selectable 10 kΩ pull-ups to VPU. U2 controls OUT0–OUT3 pull-ups; U7 controls OUT4–OUT5.</figcaption>
</figure>

The input/output TVS parts have 16 V stand-off, which does **not** establish a tested 16 V operating limit. Direct 24 V signals require external adaptation. Maximum pulse rates and complete board-level voltage limits have not been qualified.

Transceiver data-sheet rates are not validated board throughput. In particular, CAN FD capability of a physical transceiver does not establish CAN FD protocol support in an installed firmware. Consult the [upstream electrical limits and protection assessment](https://github.com/jobes/dronecan-firmwares/blob/edb95377f32e1cdcc40a5ce5a369cfa39e971439/hardware/dronecan-bridge/stm_dronecan-bridge_readme.md#voltage-limits), including the unverified CAN2 surge-protection coordination.

## Initial checks and programming

1. Inspect assembly, polarity, connector orientation and all DIP switch positions.
2. With power disconnected, check for shorts on the supply rails and unintended connections between canGND and local GND.
3. Apply correctly polarized, current-limited regulated 5 V at U5. Check the DroneCAN-side and isolated local supply rails.
4. Check the SWD target reference, local ground and reset wiring before programming.
5. Choose the firmware and its matching bootloader/memory map. RDAC VD Emulator requires the 512 KB CE bootloader; see its [installation instructions](/docs/rdac-vd-emulator/#firmware-installation).
6. Configure termination, bias and pull-ups for the selected firmware and external equipment. Verify levels and waveform before connecting the complete system.

## Source documentation

The PCB captures and schematic sheets in this guide were exported from the EasyEDA Pro hardware project. Click an image to enlarge it. The original drawings retain their sheet/version labels; use Downloads and the firmware guide to identify supported versions.

This guide summarizes the published [hardware documentation](https://github.com/jobes/dronecan-firmwares/blob/edb95377f32e1cdcc40a5ce5a369cfa39e971439/hardware/dronecan-bridge/stm_dronecan-bridge_readme.md). The source package also includes a [PDF](https://raw.githubusercontent.com/jobes/dronecan-firmwares/edb95377f32e1cdcc40a5ce5a369cfa39e971439/hardware/dronecan-bridge/DroneCAN-Bridge.pdf) and [BOM](https://raw.githubusercontent.com/jobes/dronecan-firmwares/edb95377f32e1cdcc40a5ce5a369cfa39e971439/hardware/dronecan-bridge/BOM.csv). Use the editable hardware project to resolve footprint orientation and schematic details.

See [licensing and branding](/docs/licensing/) for firmware, hardware design and documentation terms. Board photographs show the supplied development hardware and do not establish production readiness.
