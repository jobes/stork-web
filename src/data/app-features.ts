// Source capabilities verified against jobes/stork at 46f49e4 on 2026-11-29.
// DroneCAN tools verified at cbbcdf6 on 2026-12-10.
// Keep requirements alongside benefits; do not imply a published binary release.
type DataTopic =
  'maps' | 'aeronautical' | 'activity' | 'weather' | 'radar' | 'traffic';
export interface AppFeature {
  id: string;
  label: string;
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
    label: 'Offline maps & navigation',
    title: 'Plan the route. Take the map.',
    description:
      'Plan with waypoints, download your flying area and follow your flight offline.',
    details: [
      {
        title: 'Prepare your route',
        text: 'Search airports, save places and reorder waypoints.',
      },
      {
        title: 'Take your maps offline',
        text: 'Download base maps, aviation layers, terrain and airport details.',
      },
      {
        title: 'Follow your progress',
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
    label: 'Weather along your route',
    title: 'The right altitude. The right time.',
    description:
      'See forecast conditions where you expect to be, at your planned altitude and arrival time.',
    details: [
      {
        title: 'Plan around the wind',
        text: 'Inspect wind, temperature, surface gusts and precipitation along your route.',
      },
      {
        title: 'Account for changing conditions',
        text: 'Adjust departure time or altitude and see wind-adjusted arrival estimates.',
      },
      {
        title: 'Use your aircraft’s limits',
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
    title: 'Understand what is on your route.',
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
    title: 'A wider view of the flight.',
    description:
      'Bring nearby traffic from network feeds and a compatible local receiver onto your map.',
    details: [
      {
        title: 'Choose your sources',
        text: 'Combine OGN, configured PureTrack access and local GDL90 data.',
      },
      {
        title: 'Focus on relevant traffic',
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
    title: 'Listen to your aircraft.',
    description:
      'Keep engine readings beside your route, with limits saved for your aircraft.',
    details: [
      {
        title: 'Engine and fuel at a glance',
        text: 'View RPM, CHT, EGT, oil temperature and pressure, and fuel quantity.',
      },
      {
        title: 'Recognise changing readings',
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
    title: 'From the airport to standby.',
    description:
      'Send an airport frequency to a compatible radio without leaving your map.',
    details: [
      {
        title: 'Tune and swap',
        text: 'Set active or standby channels, swap frequencies and monitor reported radio status.',
      },
      {
        title: 'Keep your regular channels',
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
    label: 'Your cockpit, your layout',
    title: 'Put your flight data where it belongs.',
    description:
      'Move widgets around the map and keep a layout for each pilot.',
    details: [
      {
        title: 'Make room for what matters',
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
    title: 'Land with a record of the flight.',
    description:
      'Automatic takeoff and landing detection records your track and available telemetry.',
    details: [
      {
        title: 'Review the flight',
        text: 'Browse statistics and recorded alerts, add notes and filter by pilot or aircraft.',
      },
      {
        title: 'Keep your track',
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
    title: 'Inspect, configure and test your DroneCAN network.',
    description:
      'Check connection diagnostics, plot received telemetry, inspect message traffic, send test broadcasts and manage files on compatible nodes.',
    details: [
      {
        title: 'Understand the connection',
        text: 'Inspect local UDP counters, received messages and numeric telemetry graphs.',
      },
      {
        title: 'Work with compatible nodes',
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
