#!/usr/bin/env python3
"""Check generated data and real loopback UDP delivery, using a temporary port."""
import json
from pathlib import Path
import socket
import subprocess
import struct
import sys
import time

sys.dont_write_bytecode = True
root = Path(__file__).resolve().parent
session = Path((root / 'runtime/latest').read_text().strip())
manifest = json.loads((session / 'session.json').read_text())
sys.path.insert(0, manifest['mock'])
from cannelloni import build_cannelloni_packet, parse_cannelloni_packet
from can_utils import parse_can_id
from constants import DRONECAN_GNSS_FIX2_DTID, DRONECAN_GNSS_FIX2_SIGNATURE, DRONECAN_INDICATED_AIRSPEED_DTID
from constants import (DRONECAN_ICE_RECIPROCATING_STATUS_DTID, DRONECAN_STORK_ENGINE_RPM_DTID,
                       DRONECAN_ICE_FUEL_TANK_STATUS_DTID, DRONECAN_VHF_FAST_STATUS_DTID,
                       DRONECAN_VHF_FULL_STATUS_DTID)
from bit_reader import BitReader
from gpx_sim import GPXSimulator
from reassembler import TransferReassembler

config = json.loads((session / 'mock.json').read_text())
sim = GPXSimulator(config['gpx'])
assert len(sim.points) == 3001 and sim.total_duration == 600
assert all(p.speed == 0 and p.v_n == 0 and p.v_e == 0 and p.v_d == 0 for p in sim.points)
assert len({(p.lat, p.lon, p.ele) for p in sim.points}) == 1
assert manifest["compass_heading_deg"] == 220
assert all(abs(p.v_d) < 0.1 for p in sim.points)
assert all(abs((b.time - a.time).total_seconds() - 0.2) < 0.0001
           for a, b in zip(sim.points, sim.points[1:]))
prefs = json.loads((session / 'data/com.inskycore.stork/shared_preferences.json').read_text())
settings = json.loads(prefs['flutter.app_settings'])
assert settings['selectedDevice']['port'] == config['local_port']
assert json.loads(prefs['flutter.app_aircrafts'])[0]['sendLivePosition'] is False

with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as probe:
    probe.bind(('127.0.0.1', 0))
    port = probe.getsockname()[1]
config['local_port'] = port
check_config = session / 'output/check-config.json'
check_config.write_text(json.dumps(config))
log_path = session / 'output/verification.log'
with log_path.open('w') as log:
    process = subprocess.Popen([sys.executable, '-B', str(root / 'stationary_mock.py'),
                                '--mock', manifest['mock'], '--config', str(check_config), '--no-discovery'],
                               cwd=session / 'work', stdout=log, stderr=log)
    try:
        reassembler = TransferReassembler({(False, DRONECAN_GNSS_FIX2_DTID): DRONECAN_GNSS_FIX2_SIGNATURE})
        fixes = 0
        zero_ias = 0
        first = last = None
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as client:
            client.bind(('127.0.0.1', 0))
            client.settimeout(0.25)
            deadline = time.monotonic() + 8
            while time.monotonic() < deadline and fixes < 15:
                assert process.poll() is None, log_path.read_text()
                client.sendto(build_cannelloni_packet(0, []), ('127.0.0.1', port))
                try:
                    packet, _ = client.recvfrom(65535)
                except socket.timeout:
                    continue
                for can_id, data in parse_cannelloni_packet(packet):
                    parsed = parse_can_id(can_id)
                    if not parsed['is_service']:
                        assert parsed['message_type_id'] not in {
                            DRONECAN_ICE_RECIPROCATING_STATUS_DTID, DRONECAN_STORK_ENGINE_RPM_DTID,
                            DRONECAN_ICE_FUEL_TANK_STATUS_DTID, DRONECAN_VHF_FAST_STATUS_DTID,
                            DRONECAN_VHF_FULL_STATUS_DTID, DRONECAN_INDICATED_AIRSPEED_DTID}, 'Unwanted engine, fuel, radio or IAS data'
                    if not parsed['is_service'] and parsed['message_type_id'] == DRONECAN_INDICATED_AIRSPEED_DTID:
                        assert struct.unpack('<e', data[:2])[0] == 0
                        zero_ias += 1
                    if not parsed['is_service'] and parsed['message_type_id'] == DRONECAN_GNSS_FIX2_DTID:
                        payload = reassembler.process_frame(parsed, data, time.monotonic())
                        if payload is not None:
                            reader = BitReader(payload)
                            reader.read_unsigned(56)
                            reader.read_unsigned(56)
                            reader.read_unsigned(3)
                            reader.read_unsigned(13)
                            reader.read_unsigned(8)
                            lon = reader.read_signed(37) / 1e8
                            lat = reader.read_signed(37) / 1e8
                            reader.read_signed(27)
                            alt = reader.read_signed(27) / 1000
                            velocity = [struct.unpack('<f', struct.pack('<I', reader.read_unsigned(32)))[0] for _ in range(3)]
                            assert abs(lat - manifest['position']['latitude']) < 1e-8
                            assert abs(lon - manifest['position']['longitude']) < 1e-8
                            assert alt == manifest['position']['altitude_m']
                            assert velocity == [0, 0, 0], velocity
                            first = payload if first is None else first
                            last = payload
                            fixes += 1
            assert fixes >= 15, f'Only {fixes} complete GNSS transfers received'
            assert first != last, 'GNSS timestamps do not advance'
            assert zero_ias == 0, 'IAS must not be transmitted'
        print(f'PASS: stationary Prievidza coordinates, zero NED velocity, {fixes} CRC-verified Fix2 transfers; no engine, fuel, radio or IAS data.')
    finally:
        process.terminate()
        try:
            process.wait(timeout=5)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait()
