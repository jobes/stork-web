export type GitHubDownloadUrl =
  | `https://github.com/${string}`
  | `https://raw.githubusercontent.com/${string}`;

export type FirmwareAttachment = Readonly<{
  name: string;
  description: string;
  url: GitHubDownloadUrl;
}>;

export type HardwareDownloadVersion = Readonly<{
  version: string;
  url: GitHubDownloadUrl;
  hardwareRevisions: readonly string[];
  description: string;
  // Set explicitly after project review; never infer a recommendation from version order.
  recommendedFor?: readonly string[];
  configurationFiles?: readonly FirmwareAttachment[];
}>;

export type HardwareDownloadItem = {
  id: string;
  kind: 'firmware' | 'design';
  name: string;
  // User-facing equipment name for a firmware variant.
  targetDevice?: string;
  documentation?: string;
  // Newest version first. Each firmware variant and design has its own history.
  versions: HardwareDownloadVersion[];
};

export type HardwareDownloadEntry = {
  moduleId: string;
  anchor: string;
  title?: string;
  // One hardware module can have multiple firmware variants for different devices.
  items: HardwareDownloadItem[];
};

export type HardwareDownloadSelection = {
  hardwareRevision: string;
  selected: HardwareDownloadVersion;
  alternatives: HardwareDownloadVersion[];
  recommended: boolean;
};

// Select independently for every board revision. A newer image for another
// board must never replace a compatible image for an older board.
export function getDownloadSelections(
  item: HardwareDownloadItem,
): HardwareDownloadSelection[] {
  for (const version of item.versions) {
    if (!version.hardwareRevisions.length) {
      throw new Error(
        `${item.id} ${version.version}: hardware revisions are required`,
      );
    }
    if (
      version.recommendedFor?.some(
        (revision) => !version.hardwareRevisions.includes(revision),
      )
    ) {
      throw new Error(
        `${item.id} ${version.version}: recommendation must match compatibility`,
      );
    }
  }
  const revisions = [
    ...new Set(item.versions.flatMap((version) => version.hardwareRevisions)),
  ].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  return revisions.map((hardwareRevision) => {
    const compatible = item.versions.filter((version) =>
      version.hardwareRevisions.includes(hardwareRevision),
    );
    const recommended = compatible.filter((version) =>
      version.recommendedFor?.includes(hardwareRevision),
    );
    if (recommended.length > 1) {
      throw new Error(
        `${item.id}: multiple recommendations for ${hardwareRevision}`,
      );
    }
    const selected = recommended[0] ?? compatible[0];
    return {
      hardwareRevision,
      selected,
      alternatives: compatible.filter((version) => version !== selected),
      recommended: recommended.length === 1,
    };
  });
}

// Each release is a historical snapshot: keep its version, compatibility,
// description and commit-pinned URL together. Add releases instead of updating
// these fields from the module's current metadata.
export const hardwareDownloads: HardwareDownloadEntry[] = [
  {
    moduleId: 'airspeed',
    anchor: 'dronecan-airspeed',
    title: 'DroneCAN Airspeed',
    items: [
      {
        id: 'dronecan-stm32-ias',
        kind: 'firmware',
        name: 'Firmware',
        versions: [
          {
            version: '0.1',
            hardwareRevisions: ['0.1'],
            description:
              'Airspeed readings with XGZP6897D-2.5-2.5KPA (non-C), ±2,500 Pa; theoretical full-scale IAS ≈230 km/h.',
            url: 'https://raw.githubusercontent.com/jobes/dronecan-firmwares/f89006b1d9dc22837cfd89a1b975f9b43d992527/hardware/dronecan-airspeed/dronecan_stm32_ias-0_1.bin',
          },
        ],
      },
      {
        id: 'pcb1-easyeda',
        kind: 'design',
        name: 'Hardware',
        versions: [
          {
            version: '0.1',
            hardwareRevisions: ['0.1'],
            description:
              'Choose a compatible drop-in pressure sensor to suit your aircraft’s maximum airspeed.',
            url: 'https://raw.githubusercontent.com/jobes/dronecan-firmwares/f89006b1d9dc22837cfd89a1b975f9b43d992527/hardware/dronecan-airspeed/dronecan-airspeed.eprj2',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'dronecan-bridge',
    anchor: 'dronecan-bridge',
    title: 'DroneCAN Bridge',
    items: [
      {
        id: 'rdac-vd-emulator',
        kind: 'firmware',
        name: 'RDAC VD Emulator',
        documentation: '/docs/rdac-vd-emulator/',
        versions: [
          {
            version: '0.1',
            hardwareRevisions: ['0.1'],
            description:
              'Converts DroneCAN engine and fuel data to RDAC VD output for Stratomaster Enigma. Requires configuration tables.',
            url: 'https://raw.githubusercontent.com/jobes/dronecan-firmwares/edb95377f32e1cdcc40a5ce5a369cfa39e971439/hardware/dronecan-bridge/rdacvd-emulator/dronecan_stm32_rdacvdemulator.bin',
            configurationFiles: [
              {
                name: 'EGT.npy',
                description: 'Exhaust gas temperature conversion',
                url: 'https://raw.githubusercontent.com/jobes/dronecan-firmwares/edb95377f32e1cdcc40a5ce5a369cfa39e971439/hardware/dronecan-bridge/rdacvd-emulator/EGT.npy',
              },
              {
                name: 'NTC_VDO_150.npy',
                description: 'Cylinder head temperature conversion',
                url: 'https://raw.githubusercontent.com/jobes/dronecan-firmwares/edb95377f32e1cdcc40a5ce5a369cfa39e971439/hardware/dronecan-bridge/rdacvd-emulator/NTC_VDO_150.npy',
              },
              {
                name: 'OIL_NTC_VDO_150.npy',
                description: 'Oil temperature conversion',
                url: 'https://raw.githubusercontent.com/jobes/dronecan-firmwares/edb95377f32e1cdcc40a5ce5a369cfa39e971439/hardware/dronecan-bridge/rdacvd-emulator/OIL_NTC_VDO_150.npy',
              },
              {
                name: 'OIL_PRESSURE_VDO.npy',
                description: 'Oil pressure conversion',
                url: 'https://raw.githubusercontent.com/jobes/dronecan-firmwares/edb95377f32e1cdcc40a5ce5a369cfa39e971439/hardware/dronecan-bridge/rdacvd-emulator/OIL_PRESSURE_VDO.npy',
              },
              {
                name: 'FUEL_LEVEL.npy',
                description: 'Fuel level conversion',
                url: 'https://raw.githubusercontent.com/jobes/dronecan-firmwares/edb95377f32e1cdcc40a5ce5a369cfa39e971439/hardware/dronecan-bridge/rdacvd-emulator/FUEL_LEVEL.npy',
              },
            ],
          },
        ],
      },
      {
        id: 'bridge-easyeda',
        kind: 'design',
        name: 'Hardware project',
        documentation: '/docs/dronecan-bridge/',
        versions: [
          {
            version: '0.1',
            hardwareRevisions: ['0.1'],
            description:
              'Editable EasyEDA Pro schematic and PCB design. Hardware remains in development.',
            url: 'https://raw.githubusercontent.com/jobes/dronecan-firmwares/edb95377f32e1cdcc40a5ce5a369cfa39e971439/hardware/dronecan-bridge/stm_dronecan-bridge.eprj2',
          },
        ],
      },
    ],
  },
];
