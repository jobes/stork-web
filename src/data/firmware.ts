import { hardwareDownloads } from './hardware-downloads';

export type FirmwareVariant = {
  id: string;
  moduleId: string;
  name: string;
  status: 'available' | 'in-preparation';
  summary: string;
  documentation?: string;
};

export const firmwareStatusLabels = {
  available: 'Available',
  'in-preparation': 'In preparation',
} as const;

export const firmwareVariants: FirmwareVariant[] = [
  {
    id: 'rdac-vd-emulator',
    moduleId: 'dronecan-bridge',
    name: 'RDAC VD Emulator',
    status: 'available',
    summary:
      'Receives DroneCAN engine and fuel data and emits RDAC VD frames for Stratomaster Enigma.',
    documentation: '/docs/rdac-vd-emulator/',
  },
  {
    id: 'rdac-vd-receiver',
    moduleId: 'dronecan-bridge',
    name: 'RDAC VD Receiver',
    status: 'in-preparation',
    summary:
      'Planned RDAC VD input integration. Firmware, supported functions and wiring guidance are not yet published here.',
  },
  {
    id: 'krt2-radio',
    moduleId: 'dronecan-bridge',
    name: 'KRT2 Radio',
    status: 'in-preparation',
    summary:
      'Planned KRT2 radio integration. Firmware, supported functions and wiring guidance are not yet published here.',
  },
];

// A download must exist before a variant can be advertised as available.
for (const variant of firmwareVariants) {
  if (
    variant.status === 'available' &&
    !hardwareDownloads.some(
      (entry) =>
        entry.moduleId === variant.moduleId &&
        entry.items.some(
          (item) =>
            item.kind === 'firmware' &&
            item.id === variant.id &&
            item.versions.length > 0,
        ),
    )
  ) {
    throw new Error(`${variant.id}: available firmware requires a download`);
  }
}
