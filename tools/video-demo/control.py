#!/usr/bin/env python3
"""Repeatable input in the isolated STORK demo, relative to its content area."""
import argparse
import json
import math
from pathlib import Path
import socket
import time

ROOT = Path(__file__).resolve().parent
KEYS = {'Enter': 0xff0d, 'Escape': 0xff1b, 'Tab': 0xff09, 'BackSpace': 0xff08,
        'Left': 0xff51, 'Up': 0xff52, 'Right': 0xff53, 'Down': 0xff54,
        'Home': 0xff50, 'End': 0xff57, 'Delete': 0xffff}


class Control:
    def __init__(self, session=None):
        self.session = session or Path((ROOT / 'runtime/latest').read_text().strip())
        self.endpoint = json.loads((self.session / 'output/control.json').read_text())['socket']

    def send(self, line):
        with socket.socket(socket.AF_UNIX, socket.SOCK_STREAM) as client:
            client.settimeout(3)
            client.connect(self.endpoint)
            client.sendall((line + '\n').encode())
            response = b''
            while not response.endswith(b'\n'):
                part = client.recv(4096)
                if not part:
                    break
                response += part
        text = response.decode().strip()
        if not text.startswith('OK'):
            raise RuntimeError(text or 'No response from demo')
        return text[2:].strip()

    def click(self, x, y):
        self.send(f'DOWN {x} {y}')
        try:
            time.sleep(.08)
        finally:
            self.send('UP')
        # Avoid lingering hover tooltips on toolbar controls during a take.
        self.send('MOVE 355 635')

    def drag(self, x, y, end_x, end_y, duration=.8):
        if not math.isfinite(duration) or not .1 <= duration <= 10:
            raise ValueError('Drag duration must be between 0.1 and 10 seconds')
        self.send(f'DOWN {x} {y}')
        try:
            steps = max(2, round(duration * 30))
            for step in range(1, steps + 1):
                time.sleep(duration / steps)
                t = step / steps
                t = t * t * (3 - 2 * t)
                self.send(f'MOVE {x + (end_x-x)*t:.3f} {y + (end_y-y)*t:.3f}')
        finally:
            self.send('UP')

    def key(self, name, modifiers=0):
        value = KEYS.get(name)
        if value is None:
            if len(name) != 1:
                raise ValueError(f'Unknown key: {name}')
            value = ord(name) if ord(name) < 256 else 0x01000000 | ord(name)
        self.send(f'KEY {value} {modifiers} 1')
        time.sleep(.03)
        self.send(f'KEY {value} {modifiers} 0')

    def type_text(self, text):
        for char in text:
            self.key('Enter' if char == '\n' else char)
            time.sleep(.05)

    def replay(self, steps, start_time=None):
        self.send('FOCUS')
        time.sleep(.15)
        timeline = steps if isinstance(steps, dict) else None
        if timeline:
            steps = timeline['steps']
            if timeline.get('viewport') != {'width': 360, 'height': 640}:
                raise ValueError('Timeline requires the 360 × 640 demo')
            info = self.send('INFO')
            if 'width=360 height=640 scale=1' not in info:
                raise RuntimeError(f'Unexpected demo viewport: {info}')
            preferences = json.loads((self.session / 'data/com.inskycore.stork/shared_preferences.json').read_text())
            navigation = json.loads(preferences['flutter.navigation_state_json'])
            settings = json.loads(preferences['flutter.app_settings'])
            for key, value in timeline.get('expected_settings', {}).items():
                if settings.get(key) != value:
                    raise RuntimeError(f'Timeline requires {key}={value}; current value is {settings.get(key)}')
            if timeline.get('require_empty_route') and navigation['points']:
                raise RuntimeError('Clear the demo route before starting this timeline')
            times = [float(step['at']) for step in steps]
            if any(not math.isfinite(t) or not 0 <= t <= 120 for t in times) or times != sorted(times):
                raise ValueError('Timeline timestamps must be ordered and between 0 and 120 seconds')
        started = time.monotonic() if start_time is None else start_time
        timings = []
        for step in steps:
            if timeline:
                remaining = step['at'] - (time.monotonic() - started)
                if remaining > 0:
                    time.sleep(remaining)
                actual = time.monotonic() - started
                timings.append(dict(action=step['action'], planned=step['at'], actual=round(actual, 3)))
                print(f'{actual:05.2f}s', end=' ', flush=True)
            action = step['action']
            print(step.get('description', action), flush=True)
            if action == 'wait':
                seconds = float(step['seconds'])
                if not 0 <= seconds <= 30:
                    raise ValueError('Wait must be between 0 and 30 seconds')
                time.sleep(seconds)
            elif action == 'click': self.click(step['x'], step['y'])
            elif action == 'drag': self.drag(step['x'], step['y'], step['end_x'], step['end_y'], step.get('duration', .8))
            elif action == 'key': self.key(step['key'], step.get('modifiers', 0))
            elif action == 'type': self.type_text(step['text'])
            elif action == 'shot': print(self.send('SCREEN ' + step['name']), flush=True)
            else: raise ValueError(f'Unknown action: {action}')
        if timeline:
            path = self.session / 'output/hero-timing.json'
            path.write_text(json.dumps(timings, indent=2) + '\n')
            print(f'Timeline log: {path}', flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--session', type=Path)
    sub = parser.add_subparsers(dest='action', required=True)
    sub.add_parser('info')
    click = sub.add_parser('click')
    click.add_argument('x', type=float); click.add_argument('y', type=float)
    drag = sub.add_parser('drag')
    for name in ('x', 'y', 'end_x', 'end_y'): drag.add_argument(name, type=float)
    drag.add_argument('--duration', type=float, default=.8)
    sub.add_parser('key').add_argument('key')
    sub.add_parser('type').add_argument('text')
    sub.add_parser('shot').add_argument('name')
    sub.add_parser('replay').add_argument('file', type=Path)
    args = parser.parse_args()
    control = Control(args.session)
    if args.action == 'info': print(control.send('INFO'))
    elif args.action == 'click': control.click(args.x, args.y)
    elif args.action == 'drag': control.drag(args.x, args.y, args.end_x, args.end_y, args.duration)
    elif args.action == 'key': control.key(args.key)
    elif args.action == 'type': control.type_text(args.text)
    elif args.action == 'shot': print(control.send('SCREEN ' + args.name))
    elif args.action == 'replay': control.replay(json.loads(args.file.read_text()))


if __name__ == '__main__':
    main()
