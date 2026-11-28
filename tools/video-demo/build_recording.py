#!/usr/bin/env python3
"""Build a separate Linux recording bundle, leaving the normal bundle intact."""
import argparse
import json
import os
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parent


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--stork-source', type=Path, default=Path('/home/vjoba/Develop/stork'))
    parser.add_argument('--flutter', default='/opt/flutter/bin/flutter')
    args = parser.parse_args()
    source = args.stork_source.resolve()
    # Flutter gives this legacy file priority over XDG_CONFIG_HOME. Never mutate it.
    if (Path.home() / '.flutter_settings').exists():
        raise RuntimeError('Legacy Flutter settings would override isolated build config')
    config = ROOT / 'runtime' / 'recording-build-config'
    config.mkdir(parents=True, exist_ok=True)
    (config / 'settings').write_text(json.dumps({
        'build-dir': 'build/recording', 'enable-linux-desktop': True,
    }) + '\n')
    env = os.environ.copy()
    env['XDG_CONFIG_HOME'] = str(config)
    subprocess.run([args.flutter, 'test', '--no-pub', str(ROOT / 'notam_demo_client_test.dart')],
                   cwd=source, env=env, check=True)
    subprocess.run([args.flutter, 'build', 'linux', '--release', '--no-pub',
                    '--target', str(ROOT / 'recording_main.dart')], cwd=source, env=env, check=True)
    bundles = list((source / 'build/recording/linux').glob('*/release/bundle/stork'))
    if len(bundles) != 1:
        raise RuntimeError(f'Expected one recording bundle, found {bundles}')
    (ROOT / 'runtime/recording-build.json').write_text(json.dumps({
        'app': str(bundles[0]), 'source': str(source), 'notams': 'demo-empty',
    }, indent=2) + '\n')
    print(f'Separate recording app: {bundles[0]}')


if __name__ == '__main__':
    main()
