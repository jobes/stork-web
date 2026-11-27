// Verified against jobes/stork README and documentation/features on 2026-11-27.
// Describes source capabilities, not a promise of a published binary release.
export const appFeatures = [
  {
    id: 'navigation',
    label: 'Navigation',
    title: 'A route that moves with you.',
    description:
      'Build waypoint routes, reorder legs and follow your progress with ETA, ETE and automatic waypoint advancement.',
    details: [
      'GPS follow mode and predictive course line',
      'Saved favourites you can add to a route',
      'Airport and airspace details from openAIP',
    ],
    source: 'navigation.md',
    dataTopics: ['aeronautical'],
  },
  {
    id: 'offline',
    label: 'Offline maps',
    title: 'Take the map with you.',
    description:
      'Download PMTiles vector maps before departure, with background downloads and progress tracking.',
    details: [
      'Locally stored maps for offline use',
      'Cached airport and airspace metadata',
      'Live services still require connectivity',
    ],
    source: 'offline-maps.md',
    dataTopics: ['maps', 'aeronautical'],
  },
  {
    id: 'weather',
    label: 'Flight forecast',
    title: 'See the wind along your route.',
    description:
      'Explore forecasts at your planned altitude and arrival time, with wind-adjusted ETA and aircraft-specific wind and gust limits.',
    details: [
      'Wind, surface gusts and precipitation',
      'Planned departure and waypoint altitudes',
      'Open-Meteo / DWD ICON EU model data; internet required',
    ],
    source: 'flight-weather.md',
    dataTopics: ['weather'],
  },
  {
    id: 'airspace',
    label: 'Aeronautical information',
    title: 'Give the map more context.',
    description:
      'Inspect airport and airspace information, with active-airspace highlighting for Slovakia and Czechia.',
    details: [
      'openAIP airport and airspace metadata',
      'Slovak and Czech AUP/UUP activity sources',
      'Published airspace activity where supported',
    ],
    source: 'active-airspaces.md',
    dataTopics: ['aeronautical', 'activity'],
  },
  {
    id: 'traffic',
    label: 'Traffic awareness',
    title: 'Bring traffic into the picture.',
    description:
      'Combine OGN, PureTrack and local GDL90 traffic with filtering and configurable collision prediction.',
    details: [
      'Multiple sources with target deduplication',
      'Horizontal and vertical traffic filters',
      'Predictive warnings depend on available traffic data',
    ],
    source: 'traffic.md',
    dataTopics: ['traffic'],
  },
  {
    id: 'instruments',
    label: 'Your cockpit',
    title: 'Keep your flight data in view.',
    description:
      'Arrange draggable, resizable instrument widgets around the map and choose the units that suit your cockpit.',
    details: [
      'Light and dark interfaces',
      'Altitude, speed and vertical-speed information',
      'Pilot and aircraft profiles; English and Slovak UI',
    ],
    source: 'customizable-widgets-layout.md',
    dataTopics: [],
  },
  {
    id: 'telemetry',
    label: 'Connected instruments',
    title: 'See what your aircraft is telling you.',
    description:
      'Receive DroneCAN data over a compatible Cannelloni UDP bridge, including engine monitoring and indicated airspeed.',
    details: [
      'RPM, fuel, oil pressure and temperature, CHT and EGT',
      'Gauges with configurable threshold alarms',
      'Node discovery, diagnostics and parameter configuration',
    ],
    source: 'engine-telemetry.md',
    dataTopics: [],
  },
  {
    id: 'radio',
    label: 'VHF radio',
    title: 'Keep frequencies close at hand.',
    description:
      'Monitor and control a compatible DroneCAN VHF radio from the app, with nearby frequency discovery and saved favourites.',
    details: [
      'Map overlay and interactive radio controls',
      'Quick and advanced control views',
      'Requires compatible radio hardware and transport',
    ],
    source: 'vhf-radio.md',
    dataTopics: ['aeronautical'],
  },
  {
    id: 'logging',
    label: 'Flight records',
    title: 'Keep the story of every flight.',
    description:
      'Record flights automatically, review flight statistics and export your track as GPX.',
    details: [
      'Automatic takeoff and landing detection',
      'Local flight and telemetry history',
      'Pilot and aircraft associations for your records',
    ],
    source: 'black-box-logging.md',
    dataTopics: [],
  },
] as const;
