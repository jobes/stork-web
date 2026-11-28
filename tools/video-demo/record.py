#!/usr/bin/env python3
"""Record only the STORK demo surface and its click pulses at 360x640 / 30 fps."""
import argparse
import datetime as dt
import json
from pathlib import Path
import re
import subprocess
import time

from control import Control


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--session', type=Path)
    parser.add_argument('--seconds', type=float)
    parser.add_argument('--name', help='New MP4 basename in the session output directory')
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--test-clicks', action='store_true', help='Open and close the main menu during an eight-second test')
    mode.add_argument('--scenario', type=Path, help='Run a timed scenario synchronized to capture')
    args = parser.parse_args()
    scenario = json.loads(args.scenario.read_text()) if args.scenario else None
    seconds = args.seconds if args.seconds is not None else (scenario['duration_seconds'] if scenario else 8)
    if not 1 <= seconds <= 120 or (args.test_clicks and seconds < 6):
        parser.error('Duration must be 1..120 seconds, and at least 6 seconds for the click test')
    if scenario and seconds < scenario['duration_seconds']:
        parser.error('Capture must cover the complete scenario')
    name = args.name or dt.datetime.now(dt.timezone.utc).strftime('stork-demo-%Y%m%dT%H%M%S%fZ.mp4')
    if not re.fullmatch(r'[a-zA-Z0-9_-]+\.mp4', name):
        parser.error('Use an MP4 basename made of letters, digits, underscores and hyphens')
    control = Control(args.session)
    control.send('FOCUS')
    time.sleep(.15)
    response = control.send(f'RECORD {name} {seconds}')
    started = int(re.search(r'started_us=(\d+)', response).group(1)) / 1e6
    print(response, flush=True)
    try:
        if args.test_clicks:
            time.sleep(max(0, started + 1 - time.monotonic()))
            control.click(40, 40)
            time.sleep(max(0, started + 3 - time.monotonic()))
            control.click(348, 320)
        elif scenario:
            control.replay(scenario, start_time=started)
        while True:
            state = control.send('RECORD_STATUS')
            if 'active=0' in state:
                break
            time.sleep(.1)
    except BaseException:
        control.send('RECORD_STOP')
        raise
    path = control.session / 'output' / name
    stats = json.loads(Path(str(path) + '.json').read_text())
    assert stats['success'] and stats['frames'] == round(seconds * 30), stats
    result = subprocess.run(['ffprobe', '-v', 'error', '-count_frames', '-show_streams',
                             '-show_format', '-of', 'json', str(path)], capture_output=True, text=True, check=True)
    probe = json.loads(result.stdout)
    videos = [s for s in probe['streams'] if s['codec_type'] == 'video']
    assert len(probe['streams']) == 1 and len(videos) == 1, 'Expected one video stream without audio'
    video = videos[0]
    assert (video['width'], video['height'], video['avg_frame_rate']) == (360, 640, '30/1'), video
    assert int(video['nb_read_frames']) == stats['frames'], video
    print(f'Verified: {path}\n{stats["frames"]} frames, 360x640, 30 fps, no audio, '
          f'{stats["duplicated_frames"]} held frames, {path.stat().st_size} bytes', flush=True)


if __name__ == '__main__':
    main()
