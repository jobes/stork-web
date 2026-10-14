export type ModuleStatus =
  'proposed' | 'planned' | 'in-development' | 'testing' | 'released';
export type HardwareModule = {
  id: string;
  name: string;
  summary: string;
  status: ModuleStatus;
  protocol: string;
  documentation?: string;
  repository?: string;
  discussion?: string;
  revision?: string;
};
// Single source of truth for the hardware catalog. Do not mark unreleased hardware as released.
export const modules: HardwareModule[] = [
  {
    id: 'airspeed',
    name: 'Airspeed',
    summary: 'Differential-pressure airspeed sensing over DroneCAN.',
    status: 'in-development',
    protocol: 'DroneCAN',
  },
  {
    id: 'airpressure',
    name: 'Airpressure',
    summary: 'Pressure measurement for altitude calculation with QNH.',
    status: 'in-development',
    protocol: 'DroneCAN',
  },
  {
    id: 'krt2-remote',
    name: 'KRT2 Remote',
    summary: 'Remote control integration for KRT2 radios.',
    status: 'in-development',
    protocol: 'DroneCAN',
  },
  {
    id: 'analog-engine',
    name: 'Analog Engine Monitoring',
    summary: 'Configurable engine sensor and pulse input module.',
    status: 'in-development',
    protocol: 'DroneCAN',
  },
  {
    id: 'esp32-gateway',
    name: 'ESP32 Gateway',
    summary: 'CAN to Wi-Fi/USB gateway using Cannelloni networking.',
    status: 'in-development',
    protocol: 'CAN / Wi-Fi / USB',
  },
];
