export type ModuleStatus =
  'proposed' | 'planned' | 'in-development' | 'testing' | 'released';
export const moduleStatusLabels: Record<ModuleStatus, string> = {
  proposed: 'Proposed',
  planned: 'Planned',
  'in-development': 'In development',
  testing: 'Testing',
  released: 'Released',
};

export type HardwareModule = {
  id: string;
  name: string;
  summary: string;
  status: ModuleStatus;
  protocol?: string;
  documentation?: string;
  repository?: string;
  discussion?: string;
  revision?: string;
  page?: string;
  image?: { src: string; alt: string; width: number; height: number };
};
// Single source of truth for the hardware catalog. Do not mark unreleased hardware as released.
export const modules: HardwareModule[] = [
  {
    id: 'dronecan-bus',
    documentation: '/docs/hardware-architecture/#dronecan-bus',
    name: 'DroneCAN Bus',
    summary:
      'Provides DroneCAN data connections and distributes power to connected modules.',
    status: 'planned',
    protocol: 'DroneCAN / Power',
  },
  {
    id: 'dronecan-gateway',
    documentation: '/docs/hardware-architecture/#dronecan-gateway',
    name: 'DroneCAN Gateway',
    summary:
      'Connects your tablet or phone running STORK to DroneCAN over Wi-Fi or USB, and supplies tablet power through USB.',
    status: 'in-development',
    protocol: 'CAN / Wi-Fi / USB',
  },
  {
    id: 'gps',
    documentation: '/docs/hardware-architecture/#gps',
    name: 'GPS',
    summary: 'Planned module for GPS positioning data.',
    status: 'planned',
  },
  {
    id: 'airspeed',
    documentation: '/docs/dronecan-airspeed/',
    page: '/hardware/dronecan-airspeed/',
    image: {
      src: '/assets/hardware/dronecan-airspeed/board-front.jpg',
      alt: 'Assembled DroneCAN Airspeed board with CAN connector and STM32 microcontroller',
      width: 1280,
      height: 960,
    },
    name: 'Airspeed',
    summary:
      'Differential-pressure sensor module reporting indicated airspeed over DroneCAN. Firmware and the EasyEDA Pro design project are available.',
    status: 'in-development',
    protocol: 'DroneCAN',
  },
  {
    id: 'airpressure',
    documentation: '/docs/hardware-architecture/#airpressure',
    name: 'Airpressure',
    summary:
      'Planned barometric pressure sensing for altitude calculation in the app using QNH.',
    status: 'planned',
    protocol: 'DroneCAN',
  },
  {
    id: 'compass',
    documentation: '/docs/hardware-architecture/#compass',
    name: 'Compass',
    summary: 'Planned module for heading data.',
    status: 'planned',
  },
  {
    id: 'dronecan-analog',
    documentation: '/docs/hardware-architecture/#dronecan-analog',
    name: 'DroneCAN Analog',
    summary:
      'Planned module to acquire analog measurements and send them over DroneCAN.',
    status: 'planned',
    protocol: 'DroneCAN',
  },
  {
    id: 'dronecan-bridge',
    documentation: '/docs/dronecan-bridge/',
    page: '/hardware/dronecan-bridge/',
    image: {
      src: '/assets/hardware/dronecan-bridge/board-bottom.jpg',
      alt: 'DroneCAN Bridge bottom side with terminal blocks and DIP switches',
      width: 1280,
      height: 960,
    },
    name: 'DroneCAN Bridge',
    summary:
      'A hardware platform for device-specific DroneCAN interfaces. RDAC VD Emulator firmware and configuration tables are available; RDAC VD Receiver and KRT2 Radio firmware are in preparation.',
    status: 'in-development',
    protocol: 'DroneCAN',
  },
  {
    id: 'ads-l-radio',
    documentation: '/docs/hardware-architecture/#ads-l-radio',
    name: 'ADS-L Radio',
    summary:
      'Planned ADS-L radio module; technical scope remains to be defined.',
    status: 'planned',
  },
  {
    id: 'black-box',
    documentation: '/docs/hardware-architecture/#black-box',
    name: 'Black Box',
    summary: 'Planned hardware device for recording flight data.',
    status: 'planned',
  },
  {
    id: 'bluetooth-audio-mixer',
    documentation: '/docs/hardware-architecture/#bluetooth-audio-mixer',
    name: 'Bluetooth Audio Mixer',
    summary: 'Planned device for mixing audio with Bluetooth connectivity.',
    status: 'planned',
    protocol: 'Bluetooth',
  },
];
