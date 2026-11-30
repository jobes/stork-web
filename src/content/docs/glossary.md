---
title: 'Terms used in these guides'
description: 'Plain-language explanations of DroneCAN, gateways, Cannelloni, mDNS, node IDs, transport counters, engine readings and airspace regions.'
order: 30
reviewedAt: '2026-11-29'
---

Use this reference when a connection or diagnostic guide introduces an unfamiliar term. For IAS, GS, TAS, ETA and ETE, see [Navigation concepts](/docs/navigation/#speed-and-arrival-estimates).

## DroneCAN and CAN bus

**CAN** is the wired communication network between compatible instruments. **DroneCAN** defines messages and services those instruments use to exchange readings and configuration. A device's support depends on the messages and services it implements.

## Gateway

A gateway connects the instrument network to the phone or tablet's network connection. In these guides, selecting a gateway means choosing the network bridge the app will use. It does not pair every individual sensor separately. See [Connect a DroneCAN gateway](/docs/gateway-connection/).

## Cannelloni and UDP

**Cannelloni** carries CAN frames across an IP network. STORK uses its UDP transport to communicate with a compatible gateway. **UDP** is the network message transport; an IP address identifies a network endpoint and a port identifies the receiving service. A working network link alone does not prove that current instrument readings are arriving.

## mDNS discovery

**mDNS** lets devices announce and discover services on a local network. It is how STORK finds compatible gateways. Network isolation or blocked discovery traffic can prevent a gateway appearing even when the phone is connected to Wi-Fi.

## Node and node ID

A **node** is a device participating in the DroneCAN network, such as a sensor or radio adapter. Its **node ID** is its address on that network. A node ID is different from a hardware unique identifier, a gateway IP address or an aircraft's OGN tracking ID.

**Dynamic node-ID allocation** assigns network addresses to nodes that support that process. It does not install firmware or establish that a sensor is calibrated.

## Transport counters

These are counts of messages, frames and errors reported by a node's communication system. In **Transport stats**, bracketed values show the change since the previous reading. They help identify communication problems; interpret a particular error using that device's documentation. See [Instrument management](/docs/instrument-management/#inspect-a-node).

## FIR and activity-fetching buffer

A **FIR**, or Flight Information Region, is a defined area in which flight information and alerting services are provided. The activity-fetching **buffer** is an area around a supported region used by STORK to begin loading activity information before the aircraft reaches it. It is a data-fetching margin, not an airspace boundary or entry permission.

## Telemetry and stale readings

**Telemetry** is measurement and status information sent to the app. A **stale** reading has not been refreshed recently enough for the app to keep treating it as current. A connected gateway can coexist with missing or expired sensor data. Use [system status](/docs/system-status/) to inspect the affected source.

## AGL and AMSL

**AGL** means above ground level; it describes height relative to the terrain below. **AMSL** means above mean sea level; it is the reference used for planned forecast altitude in these guides. They are different references, so check the label before comparing values. See [Flight instruments](/docs/flight-instruments/#check-altitude-and-calibrate-qnh).

## RPM

**RPM** means revolutions per minute, the unit used to display reported engine rotational speed. It is separate from aircraft airspeed or groundspeed.

## CHT

**CHT** means cylinder head temperature: the reported temperature of an engine cylinder head. Where several cylinders or channels are reported, check which one each value represents.

## EGT

**EGT** means exhaust gas temperature: the reported temperature of the engine's exhaust gases at the sensor location. EGT and CHT measure different things and use separate limits. See [Monitor engine readings and limits](/docs/engine-instruments/) to interpret the gauges.
