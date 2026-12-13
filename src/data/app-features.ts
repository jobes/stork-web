// Source capabilities verified against jobes/stork at 46f49e4 on 2026-11-29.
// DroneCAN tools verified at cbbcdf6 on 2026-12-10.
// Keep requirements alongside benefits; do not imply a published binary release.
type DataTopic =
  'maps' | 'aeronautical' | 'activity' | 'weather' | 'radar' | 'traffic';
export interface AppFeature {
  id: string;
  label?: string;
  title: string;
  description: string;
  details: { title: string; text: string }[];
  requirement: string;
  href: string;
  link: string;
  dataTopics: DataTopic[];
}

export const appFeatures: AppFeature[] = [
  {
    id: 'navigation',
    title: 'Plan a route from Prievidza to Partizánske',
    description:
      'Add Nováky as the intermediate waypoint. Download the map for both legs while you have a connection so you can follow the route offline.',
    details: [
      {
        title: 'Prepare your route',
        text: 'Search airports, save places and reorder waypoints.',
      },
      {
        title: 'Offline downloads',
        text: 'Download base maps, aviation layers, terrain and airport details.',
      },
      {
        title: 'Time and distance',
        text: 'Keep time and distance to your next point and destination in view.',
      },
    ],
    requirement:
      'Live services and online town search need an internet connection.',
    href: '/docs/route-planning/',
    link: 'Navigation guide',
    dataTopics: ['maps', 'aeronautical'],
  },
  {
    id: 'weather',
    title: 'What wind can I expect at Nováky when I get there?',
    description:
      'Open the Nováky waypoint to see the forecast for your planned altitude and time of arrival. Try a later departure to compare the wind at the same point.',
    details: [
      {
        title: 'Wind and precipitation',
        text: 'Inspect wind, temperature, surface gusts and precipitation along your route.',
      },
      {
        title: 'Departure time and altitude',
        text: 'Adjust departure time or altitude and see wind-adjusted arrival estimates.',
      },
      {
        title: 'Wind and gust limits',
        text: 'Set wind and gust thresholds, review route warnings and precipitation radar.',
      },
    ],
    requirement:
      'Internet required. Forecasts remain in memory for the current session.',
    href: '/docs/route-weather/',
    link: 'Route weather guide',
    dataTopics: ['weather', 'radar'],
  },
  {
    id: 'airspace',
    label: 'Airspaces & airports',
    title: 'Airport details and airspace activity',
    description:
      'Tap the map for airport information, airspace boundaries and vertical limits.',
    details: [
      {
        title: 'Airport details',
        text: 'Inspect available runways, elevation and published frequencies.',
      },
      {
        title: 'Airspace activity',
        text: 'See active, inactive or unknown status, with source and validity where available.',
      },
    ],
    requirement:
      'Live activity covers Slovakia and Czechia. Verify current official information.',
    href: '/docs/airports-airspaces/',
    link: 'Airspace coverage',
    dataTopics: ['aeronautical', 'activity'],
  },
  {
    id: 'traffic',
    label: 'Traffic awareness',
    title: 'Traffic sources and map filters',
    description:
      'Bring nearby traffic from network feeds and a compatible local receiver onto your map.',
    details: [
      {
        title: 'Choose your sources',
        text: 'Combine OGN, configured PureTrack access and local GDL90 data.',
      },
      {
        title: 'Filters and advisories',
        text: 'Filter by distance and relative altitude, inspect targets and configure predictive visual advisories.',
      },
    ],
    requirement:
      'Coverage depends on sources, equipment and connectivity. Traffic information supplements lookout.',
    href: '/docs/traffic/',
    link: 'Traffic guide',
    dataTopics: ['traffic'],
  },
  {
    id: 'telemetry',
    label: 'Connected engine instruments',
    title: 'Engine readings and aircraft limits',
    description:
      'Keep engine readings beside your route, with limits saved for your aircraft.',
    details: [
      {
        title: 'Engine and fuel readings',
        text: 'View RPM, CHT, EGT, oil temperature and pressure, and fuel quantity.',
      },
      {
        title: 'Thresholds and data status',
        text: 'Set warning thresholds and distinguish limit exceedances from missing or expired data.',
      },
    ],
    requirement: 'Requires compatible sensors and a DroneCAN gateway.',
    href: '/docs/engine-instruments/',
    link: 'Connection & instrument guide',
    dataTopics: [],
  },
  {
    id: 'radio',
    label: 'VHF radio control',
    title: 'Radio frequencies and standby control',
    description:
      'Send an airport frequency to a compatible radio without leaving your map.',
    details: [
      {
        title: 'Tune and swap',
        text: 'Set active or standby channels, swap frequencies and monitor reported radio status.',
      },
      {
        title: 'Saved frequencies and audio controls',
        text: 'Save favourite frequencies and use the audio controls supported by your radio.',
      },
    ],
    requirement:
      'Requires a radio or adapter supporting the STORK DroneCAN protocol and a compatible gateway.',
    href: '/docs/vhf-radio/',
    link: 'Radio compatibility',
    dataTopics: ['aeronautical'],
  },
  {
    id: 'instruments',
    label: 'Widgets and pilot profiles',
    title: 'Your cockpit. Your layout.',
    description:
      'Move widgets around the map and keep a layout for each pilot.',
    details: [
      {
        title: 'Display preferences',
        text: 'Adjust controls independently of map labels; choose your theme and units.',
      },
      {
        title: 'Switch profiles',
        text: 'Keep pilot preferences and aircraft settings ready for your next flight.',
      },
    ],
    requirement:
      'Readings depend on GPS, terrain data and connected sensors. Layouts are saved locally.',
    href: '/docs/display-layout/',
    link: 'Customize your cockpit',
    dataTopics: [],
  },
  {
    id: 'logging',
    label: 'Automatic flight logbook',
    title: 'Flight records and GPX export',
    description:
      'Automatic takeoff and landing detection records your track and available telemetry.',
    details: [
      {
        title: 'Review the flight',
        text: 'Browse statistics and recorded alerts, add notes and filter by pilot or aircraft.',
      },
      {
        title: 'GPX export',
        text: 'Export the recorded route as GPX.',
      },
    ],
    requirement:
      'Stored on your device. Background recording depends on system permissions.',
    href: '/docs/flight-recording/',
    link: 'Flight records & GPX',
    dataTopics: [],
  },
  {
    id: 'dronecan',
    label: 'DroneCAN tools',
    title: 'DroneCAN diagnostics and node management',
    description:
      'Check connection diagnostics, plot received telemetry, inspect message traffic, send test broadcasts and manage files on compatible nodes.',
    details: [
      {
        title: 'Connection diagnostics',
        text: 'Inspect local UDP counters, received messages and numeric telemetry graphs.',
      },
      {
        title: 'Node testing and files',
        text: 'Use test broadcasts for ground testing and edit device files in text, hex or NPY views.',
      },
    ],
    requirement:
      'Requires a connected compatible gateway. Available device actions depend on supported node services. Test broadcasts use the real CAN bus.',
    href: '/docs/dronecan-tools/',
    link: 'DroneCAN tools guide',
    dataTopics: [],
  },
];
