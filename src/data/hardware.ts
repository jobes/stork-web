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
// Array order is the display order, independent of status and photographs.
export const modules: HardwareModule[] = [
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
    id: 'dronecan-gateway',
    documentation: '/docs/hardware-architecture/#dronecan-gateway',
    name: 'DroneCAN Gateway',
    summary:
      'Connects your tablet or phone running STORK to DroneCAN over Wi-Fi or USB, and supplies tablet power through USB.',
    status: 'in-development',
    protocol: 'CAN / Wi-Fi / USB',
  },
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
    id: 'gps',
    documentation: '/docs/hardware-architecture/#gps',
    name: 'GPS',
    summary: 'Aircraft position from GPS.',
    status: 'planned',
  },
  {
    id: 'airpressure',
    documentation: '/docs/hardware-architecture/#airpressure',
    name: 'Airpressure',
    summary:
      'Barometric pressure for altitude calculations in the app using QNH.',
    status: 'planned',
    protocol: 'DroneCAN',
  },
  {
    id: 'compass',
    documentation: '/docs/hardware-architecture/#compass',
    name: 'Compass',
    summary: 'Aircraft heading from a compass sensor.',
    status: 'planned',
  },
  {
    id: 'dronecan-analog',
    documentation: '/docs/hardware-architecture/#dronecan-analog',
    name: 'DroneCAN Analog',
    summary: 'Analog sensor measurements for the DroneCAN network.',
    status: 'planned',
    protocol: 'DroneCAN',
  },
  {
    id: 'ads-l-radio',
    documentation: '/docs/hardware-architecture/#ads-l-radio',
    name: 'ADS-L Radio',
    summary: 'ADS-L radio module. Its technical scope is still open.',
    status: 'planned',
  },
  {
    id: 'black-box',
    documentation: '/docs/hardware-architecture/#black-box',
    name: 'Black Box',
    summary: 'Onboard recording of flight data.',
    status: 'planned',
  },
  {
    id: 'bluetooth-audio-mixer',
    documentation: '/docs/hardware-architecture/#bluetooth-audio-mixer',
    name: 'Bluetooth Audio Mixer',
    summary: 'Audio mixing with Bluetooth connectivity.',
    status: 'planned',
    protocol: 'Bluetooth',
  },
];
