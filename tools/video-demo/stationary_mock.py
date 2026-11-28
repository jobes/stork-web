#!/usr/bin/env python3
"""Run the existing mock runtime with valid zero-IAS recording data."""
import argparse
import asyncio
import copy
from contextlib import asynccontextmanager
import json
import logging
from pathlib import Path
import sys


def load_stationary_config(path):
    from config_loader import _validate_server_config
    config = json.loads(Path(path).read_text())
    ias = config['indicated_airspeed']
    if ias['min_ias_kmh'] != 0 or ias['max_ias_kmh'] != 0:
        raise ValueError('The stationary recording requires exactly zero IAS')
    # The upstream publisher supports zero, but its loader requires positive IAS.
    # Keep all other upstream validation and allow this one physical ground state.
    validation = copy.deepcopy(config)
    validation['indicated_airspeed'].pop('min_ias_kmh')
    validation['indicated_airspeed'].pop('max_ias_kmh')
    _validate_server_config(validation)
    return config


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--mock', type=Path, required=True)
    parser.add_argument('--config', type=Path, required=True)
    parser.add_argument('--no-discovery', action='store_true', help='UDP verification only; do not advertise mDNS')
    args = parser.parse_args()
    sys.dont_write_bytecode = True
    sys.path.insert(0, str(args.mock))
    from app_runtime import run_server
    import app_runtime
    from constants import DRONECAN_VHF_ACTION_DTID
    original_build = app_runtime.build_default_node

    def navigation_only_node(config, clock):
        node = original_build(config, clock)
        excluded = {'IceReciprocatingPublisher', 'StorkEngineRPMPublisher',
                    'IceFuelTankPublisher', 'VhfRadioPublisher', 'IndicatedAirspeedPublisher'}
        node.publishers = [publisher for publisher in node.publishers
                           if type(publisher).__name__ not in excluded]
        node.service_handlers.pop(DRONECAN_VHF_ACTION_DTID, None)
        return node

    app_runtime.build_default_node = navigation_only_node
    if args.no_discovery:
        @asynccontextmanager
        async def no_discovery(info):
            yield
        app_runtime.mdns_service = no_discovery
    logging.basicConfig(level=logging.INFO, format='%(asctime)s %(message)s')
    try:
        asyncio.run(run_server(load_stationary_config(args.config)))
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
