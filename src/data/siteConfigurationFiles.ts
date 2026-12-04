export type AvoidanceZoneRecord = {
  id: string;
  name: string;
  lastModifiedLabel: string;
};

export type OtherConfigFileType = {
  id: string;
  title: string;
  extensionsLabel: string;
  iconName: string;
};

export const AVOIDANCE_ZONE_AVAILABILITY = [
  { value: 'available', label: 'Available' },
  { value: 'archive', label: 'Archive' },
] as const;

export const MOCK_AVOIDANCE_ZONES: AvoidanceZoneRecord[] = [
  {
    id: 'zone-siteworks',
    name: 'Siteworks',
    lastModifiedLabel:
      'Last modified by TSC5 Controller (SN 0092J081YU)  02/07/2026',
  },
  {
    id: 'zone-dam',
    name: 'Dam',
    lastModifiedLabel: 'Last modified by Rakeshwar T, 02/07/2026',
  },
  {
    id: 'zone-hvpowerline',
    name: 'HV Powerline',
    lastModifiedLabel: 'Last modified by Rakeshwar T, 21/03/2026',
  },
];

export const OTHER_CONFIG_FILE_TYPES: OtherConfigFileType[] = [
  {
    id: 'feature-code-library',
    title: 'Feature Code Library',
    extensionsLabel: '.fxl',
    iconName: 'document',
  },
  {
    id: 'site-configuration',
    title: 'Site Configuration',
    extensionsLabel: 'site.xml',
    iconName: 'gears',
  },
  {
    id: 'site-map',
    title: 'Site Map',
    extensionsLabel: '.svl .smz .dxf .dwg',
    iconName: 'map',
  },
  {
    id: 'gcs900-calibration',
    title: 'GCS900 Calibration',
    extensionsLabel: '.cfg',
    iconName: 'satellite',
  },
];