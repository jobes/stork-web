import { modules } from './hardware';

export type RoadmapStatus =
  | 'implemented'
  | 'proposed'
  | 'planned'
  | 'in-development'
  | 'testing'
  | 'released';
export type RoadmapItem = {
  id: string;
  title: string;
  status: RoadmapStatus;
  description: string;
  source: string;
};
export const roadmapUpdatedAt = '2026-11-29';

// Hardware status and descriptions come from the catalog, not a second list.
export const roadmap: RoadmapItem[] = [
  {
    id: 'navigation',
    title: 'Moving map, routes and offline data',
    status: 'implemented',
    description:
      'GPS navigation, waypoint routes, offline areas and saved places.',
    source: '/docs/features/#position-and-route-navigation',
  },
  {
    id: 'instruments',
    title: 'Instruments and flight records',
    status: 'implemented',
    description: 'Configurable widgets, flight logging and logbook summaries.',
    source: '/docs/features/#flight-recording-and-logbook',
  },
  {
    id: 'traffic',
    title: 'Traffic and visual advisories',
    status: 'implemented',
    description:
      'Multiple traffic inputs and configurable proximity predictions.',
    source: '/docs/traffic/',
  },
  {
    id: 'telemetry',
    title: 'DroneCAN telemetry and radio control',
    status: 'implemented',
    description:
      'App-side support; compatible equipment and a gateway are required.',
    source: '/docs/features/#connected-instrument-management',
  },
  {
    id: 'weather',
    title: 'Route forecasts and radar',
    status: 'implemented',
    description:
      'Forecast profiles, wind-adjusted arrival estimates and radar imagery.',
    source: '/docs/features/#route-forecasts',
  },
  ...modules.map((module) => ({
    id: module.id,
    title: module.name,
    status: module.status,
    description: module.summary,
    source: module.documentation ?? '/hardware/',
  })),
  {
    id: 'hardware-release',
    title: 'Hardware validation and design packages',
    status: 'planned',
    description:
      'Document revisions, electrical interfaces, test results, limitations and source packages before a build-ready release.',
    source: '/docs/hardware-architecture/#evidence-for-a-hardware-release',
  },
  {
    id: 'google-play',
    title: 'Public Google Play release',
    status: 'planned',
    description:
      'A public distribution channel; no release date or store listing is announced here.',
    source: '/downloads/',
  },
  {
    id: 'forum',
    title: 'Community forum on Flarum',
    status: 'planned',
    description:
      'A future discussion space. Use GitHub Issues for current project feedback.',
    source: 'https://github.com/jobes/stork/issues',
  },
  {
    id: 'interoperability',
    title: 'Broader third-party interoperability',
    status: 'planned',
    description:
      'Further device and network integration, subject to documented interfaces and compatibility testing.',
    source: '/docs/hardware-architecture/#dronecan-bridge',
  },
];
