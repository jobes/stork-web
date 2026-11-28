#!/usr/bin/env python3
"""Prepare isolated recording data without changing STORK or the mock repository."""
import argparse
import copy
import datetime as dt
import json
import math
import os
from pathlib import Path
import shlex
import subprocess
import sys
import xml.etree.ElementTree as ET
from preset import load_preset, save_preset

ROOT = Path(__file__).resolve().parent
DEFAULT_MOCK = Path('/home/vjoba/Develop/canneloni-mock-server')
DEFAULT_SOURCE = Path('/home/vjoba/Develop/stork')
DEFAULT_APP = DEFAULT_SOURCE / 'build/linux/x64/release/bundle/stork'


# A point just inside the northeastern end of the asphalt runway at LZPE.
# Location is synthetic recording data, not an operational departure procedure.
STATIONARY_POSITION = (48.76925, 18.59128, 260.0)
HEADING = 220.0


def point(seconds):
    return STATIONARY_POSITION


def prepare(args):
    sys.dont_write_bytecode = True
    sys.path.insert(0, str(args.mock))
    from config_loader import DEFAULT_CONFIG
    from stationary_mock import load_stationary_config
    from gpx_sim import GPXSimulator

    now = dt.datetime.now(dt.timezone.utc)
    session = ROOT / 'runtime' / now.strftime('%Y%m%dT%H%M%S%fZ')
    session.mkdir(parents=True)
    ns = 'http://www.topografix.com/GPX/1/1'
    ET.register_namespace('', ns)
    tag = lambda name: f'{{{ns}}}{name}'
    gpx = ET.Element(tag('gpx'), version='1.1', creator='STORK website demo')
    route = []
    for name, lat, lon in (
        ('Novaky vicinity', 48.714, 18.548),
        ('Partizanske vicinity', 48.630, 18.383),
    ):
        route.append(dict(latitude=lat, longitude=lon, name=name,
                          isAirport=False, weatherAltitudeFeet=2800))
        wpt = ET.SubElement(gpx, tag('wpt'), lat=f'{lat:.9f}', lon=f'{lon:.9f}')
        ET.SubElement(wpt, tag('name')).text = name
    track = ET.SubElement(gpx, tag('trk'))
    ET.SubElement(track, tag('name')).text = 'Synthetic STORK recording flight'
    segment = ET.SubElement(track, tag('trkseg'))
    for index in range(3001):
        seconds = index / 5
        lat, lon, alt = point(seconds)
        p = ET.SubElement(segment, tag('trkpt'), lat=f'{lat:.9f}', lon=f'{lon:.9f}')
        ET.SubElement(p, tag('ele')).text = f'{alt:.3f}'
        ET.SubElement(p, tag('time')).text = (now + dt.timedelta(seconds=seconds)).isoformat().replace('+00:00', 'Z')
    ET.indent(gpx)
    gpx_path = session / 'flight.gpx'
    ET.ElementTree(gpx).write(gpx_path, encoding='utf-8', xml_declaration=True)

    config = copy.deepcopy(DEFAULT_CONFIG)
    # Freeze all random ranges at sensible values, including nested defaults.
    def freeze(value):
        if isinstance(value, dict):
            if 'min' in value and 'max' in value:
                middle = (value['min'] + value['max']) / 2
                if isinstance(value['min'], int) and isinstance(value['max'], int):
                    middle = round(middle)
                return dict(min=middle, max=middle)
            return {key: freeze(item) for key, item in value.items()}
        if isinstance(value, list):
            return [freeze(item) for item in value]
        return value
    config = freeze(config)
    config.update(gpx=str(gpx_path), local_port=args.port,
                  node_name='stork.video.demo', node_id=42)
    def fixed(section, **values):
        for key, value in values.items():
            config[section][key] = dict(min=value, max=value)
    fixed('ice_reciprocating', state=2, flags=0, engine_speed_rpm=2000,
          oil_pressure=300.0, oil_temperature=363.15,
          coolant_temperature=363.15, throttle_position_percent=12,
          estimated_consumed_fuel_volume_cm3=1000.0,
          fuel_consumption_rate_cm3pm=90.0, spark_plug_usage=0)
    fixed('stork_engine_rpm', state=2, engine_speed_rpm=2000,
          throttle_position_percent=12)
    fixed('ice_fuel_tank', available_fuel_volume_cm3=30000.0,
          fuel_consumption_rate_cm3pm=90.0, fuel_temperature=288.15)
    for cylinder in config['ice_reciprocating']['cylinder_status']:
        cylinder['exhaust_gas_temperature'] = dict(min=1073.15, max=1073.15)
        cylinder['cylinder_head_temperature'] = dict(min=373.15, max=373.15)
    config['indicated_airspeed'].update(interval=0.2, min_ias_kmh=0.0, max_ias_kmh=0.0)
    config_path = session / 'mock.json'
    config_path.write_text(json.dumps(config, indent=2) + '\n')
    load_stationary_config(config_path)
    sim = GPXSimulator(str(gpx_path))
    assert len(sim.points) == 3001 and sim.total_duration == 600
    assert all(p.speed == 0 and p.v_n == 0 and p.v_e == 0 and p.v_d == 0 for p in sim.points)

    from app_runtime import get_local_ip
    settings = dict(autoSelectDevice=True, selectedDevice=dict(
        name='avionics-dronecan._cannelloni._udp.local',
        hostname='mockavionics.local', ip=get_local_ip(), port=args.port),
        mapDefaultZoom=11.0, mapOverviewZoom=11.0, mapFollowZoom=12.0,
        mapFollowPitch=45.0, speedUnit='kmh', altitudeUnit='meters',
        heightUnit='meters', windSpeedUnit='kmh', showFlightWeather=True,
        airplaneId='video-demo-aircraft', ognEnabled=False, pureTrackEnabled=False,
        gdl90Enabled=False, areWidgetsDraggable=False)
    preset = load_preset()
    if preset:
        settings.update(preset['settings'])
    aircraft = [dict(id='video-demo-aircraft', name='STORK Demo',
                     type='poweredAircraft', sendLivePosition=False,
                     ognDeviceId='', cruiseSpeedMs=100 / 3.6,
                     weatherAltitudeFeet=2800)]
    navigation = dict(points=route if args.preset_route else [], isActive=False,
                      wasAutoAdvanced=False)
    prefs = {'flutter.appThemeMode': 'dark', 'flutter.appLanguage': 'english',
             'flutter.app_settings': json.dumps(settings),
             'flutter.app_aircrafts': json.dumps(aircraft),
             'flutter.navigation_state_json': json.dumps(navigation)}
    if preset:
        for key in ('appThemeMode', 'appLanguage'):
            if key in preset:
                prefs[f'flutter.{key}'] = preset[key]
    support = session / 'data' / 'com.inskycore.stork'
    support.mkdir(parents=True)
    (support / 'shared_preferences.json').write_text(json.dumps(prefs, indent=2) + '\n')
    for folder in ('config', 'cache', 'documents', 'output', 'work'):
        (session / folder).mkdir()
    (session / 'config' / 'user-dirs.dirs').write_text(
        f'XDG_DOCUMENTS_DIR="{session / "documents"}"\n')
    manifest = dict(mock=str(args.mock.resolve()), app=str(args.app.resolve()),
                    stork_source=str(args.stork_source.resolve()),
                    port=args.port, start_utc=now.isoformat(), duration_seconds=600,
                    route=route, preset_route=args.preset_route,
                    position=dict(latitude=point(0)[0], longitude=point(0)[1], altitude_m=point(0)[2]),
                    compass_heading_deg=HEADING, ground_speed_ms=0, indicated_airspeed_ms=0,
                    capture=dict(width=360, height=640, fps=30),
                    synthetic=True)
    (session / 'session.json').write_text(json.dumps(manifest, indent=2) + '\n')
    (ROOT / 'runtime' / 'latest').write_text(str(session) + '\n')
    print(f'Prepared: {session}\nGPX: 3001 stationary fixes / 5 Hz / 10 minutes / 0 km/h / compass 220°')
    print(f'Mock endpoint: 127.0.0.1:{args.port}; route preset: {args.preset_route}')


def launch(args):
    session = args.session or Path((ROOT / 'runtime' / 'latest').read_text().strip())
    session = session.resolve()
    manifest = json.loads((session / 'session.json').read_text())
    env = os.environ.copy()
    env['PYTHONDONTWRITEBYTECODE'] = '1'
    if args.command == 'mock':
        return subprocess.call([sys.executable, '-B', str(ROOT / 'stationary_mock.py'),
                                '--mock', manifest['mock'], '--config', str(session / 'mock.json')],
                               cwd=session / 'work', env=env)
    for key, folder in [('XDG_DATA_HOME', 'data'), ('XDG_CONFIG_HOME', 'config'),
                        ('XDG_CACHE_HOME', 'cache')]:
        env[key] = str(session / folder)
    env['LANGUAGE'] = 'en'
    if args.real_notams:
        app = manifest['app']
        env.pop('STORK_DEMO_NOTAMS_EMPTY', None)
        env.pop('STORK_DEMO_PROFILE', None)
    else:
        recording_metadata = ROOT / 'runtime/recording-build.json'
        if not recording_metadata.exists():
            raise RuntimeError('Run python3 -B tools/video-demo/build_recording.py first')
        recording_build = json.loads(recording_metadata.read_text())
        app = recording_build['app']
        env['STORK_DEMO_NOTAMS_EMPTY'] = '1'
        env['STORK_DEMO_PROFILE'] = 'recording'
    # Interpose only the GTK window setup; keep the original STORK bundle intact.
    adapter = session / 'output' / 'window.so'
    flags = subprocess.check_output(
        ['pkg-config', '--cflags', '--libs', 'gtk+-3.0'], text=True)
    flutter_headers = Path(manifest.get('stork_source', str(DEFAULT_SOURCE))) / 'linux/flutter/ephemeral'
    subprocess.run(['cc', '-shared', '-fPIC', '-Wall', '-Wextra', '-Werror',
                    str(ROOT / 'window.c'), str(ROOT / 'control.c'), str(ROOT / 'sensors.c'), str(ROOT / 'record.c'),
                    '-I', str(flutter_headers), '-o', str(adapter.with_suffix('.new.so')),
                    *shlex.split(flags), '-ldl', '-lm'], check=True)
    adapter.with_suffix('.new.so').replace(adapter)
    env['LD_PRELOAD'] = str(adapter) + (':' + env['LD_PRELOAD'] if env.get('LD_PRELOAD') else '')
    env['GDK_SCALE'] = '1'
    env['GDK_DPI_SCALE'] = '1'
    # Native Wayland derives scale from the output and ignores GDK_SCALE here.
    # XWayland gives this one recording window an explicit GTK buffer scale.
    env['GDK_BACKEND'] = 'x11'
    env['STORK_DEMO_WIDTH'] = '360'
    env['STORK_DEMO_HEIGHT'] = '640'
    env['STORK_DEMO_CLICK_PULSES'] = '1'
    env['STORK_DEMO_COMPASS_HEADING'] = str(manifest['compass_heading_deg'])
    control_path = f'/tmp/stork-demo-{os.getuid()}-{os.getpid()}.sock'
    env['STORK_DEMO_CONTROL_SOCKET'] = control_path
    (session / 'output' / 'control.json').write_text(json.dumps(dict(socket=control_path)) + '\n')
    report = session / 'output' / 'window-geometry.json'
    report.unlink(missing_ok=True)
    env['STORK_DEMO_GEOMETRY_REPORT'] = str(report)
    print('Demo content: 360 × 640 pixels at 1× scale, with click pulses.', flush=True)
    print(f'Actual GTK content dimensions will be recorded in {report}', flush=True)
    try:
        return subprocess.call([app], cwd=session / 'work', env=env)
    finally:
        Path(control_path).unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest='command', required=True)
    prep = commands.add_parser('prepare')
    prep.add_argument('--mock', type=Path, default=DEFAULT_MOCK)
    prep.add_argument('--app', type=Path, default=DEFAULT_APP)
    prep.add_argument('--stork-source', type=Path, default=DEFAULT_SOURCE)
    prep.add_argument('--port', type=int, default=20101)
    prep.add_argument('--preset-route', action='store_true')
    for name in ('mock', 'app'):
        command = commands.add_parser(name)
        command.add_argument('--session', type=Path)
        if name == 'app':
            command.add_argument('--real-notams', action='store_true', help='Use the ordinary app and real NOTAM source')
    commands.add_parser('save-preset').add_argument('--session', type=Path)
    args = parser.parse_args()
    if args.command == 'prepare':
        prepare(args)
    elif args.command == 'save-preset':
        session = args.session or Path((ROOT / 'runtime/latest').read_text().strip())
        save_preset(session)
    else:
        sys.exit(launch(args))


if __name__ == '__main__':
    main()
