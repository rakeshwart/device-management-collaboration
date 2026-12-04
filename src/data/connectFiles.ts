export type ConnectFileKind = 'folder' | 'file';

/** Design-sync panel content (Figma 336:57792). */
export type ConnectDesignSyncDetails = {
  title: string;
  designHeading: string;
  designFileName: string;
  publishStatus: string;
  publishedToDevices: string;
  description: string;
};

export type ConnectFile = {
  id: string;
  name: string;
  kind: ConnectFileKind;
  modifiedBy: string;
  modifiedOn: string;
  size: string;
  tags: string;
  /** File version shown in the generic file details panel. */
  version?: number;
  createdOn?: string;
  createdBy?: string;
  /** Rich design-sync side panel copy when the row is a Trimble design file. */
  designSync?: ConnectDesignSyncDetails;
};

/** Sample Connect project files. The same list is shown for every project. */
export const CONNECT_SAMPLE_FILES: readonly ConnectFile[] = [
  {
    id: '3d',
    name: '3D',
    kind: 'folder',
    modifiedBy: 'Vasundhara Sridharan',
    modifiedOn: 'Feb 24, 2026 10:09 PM',
    size: '9.97 KB',
    tags: '',
  },
  {
    id: 'archived',
    name: 'Archived',
    kind: 'folder',
    modifiedBy: 'Rakeshwar T',
    modifiedOn: 'Mar 26, 2024 03:04 AM',
    size: '0 B',
    tags: '',
  },
  {
    id: 'designs',
    name: 'Designs',
    kind: 'folder',
    modifiedBy: 'Vasundhara Sridharan',
    modifiedOn: 'Apr 28, 2025 03:48 AM',
    size: '5.15 MB',
    tags: '',
  },
  {
    id: 'sample',
    name: 'Sample',
    kind: 'folder',
    modifiedBy: 'Rakeshwar T',
    modifiedOn: 'Apr 28, 2025 03:44 AM',
    size: '97.74 MB',
    tags: '',
  },
  {
    id: 'kettlewell-tbcsync-v06',
    name: 'Kettlewell Drive_TBCsync.V06',
    kind: 'file',
    modifiedBy: 'Vasundhara Sridharan',
    modifiedOn: 'Jun 24, 2026 06:25 PM',
    size: '0 B',
    tags: '',
    designSync: {
      title: 'Kettlewell Drive_TBCsync.V06',
      designHeading: 'Design',
      designFileName: 'Kettlewell Drive_TBCsync.vcl',
      publishStatus: 'Success',
      publishedToDevices: 'All',
      description: '',
    },
  },
  {
    id: 'kettlewell-trb',
    name: 'Kettlewell Drive - Site Cal (wuhrHCBI7X4).trb',
    kind: 'file',
    modifiedBy: 'Rakeshwar T',
    modifiedOn: 'Jun 24, 2026 06:25 PM',
    size: '0 B',
    tags: '',
    version: 1,
    createdOn: 'Jun 24, 2026 06:25 PM',
    createdBy: 'Vasundhara Sridharan',
  },
  {
    id: 'road-model-ttm',
    name: 'RoadModel.ttm',
    kind: 'file',
    modifiedBy: 'Vasundhara Sridharan',
    modifiedOn: 'Feb 01, 2026 11:05 PM',
    size: '1.03 MB',
    tags: '',
    version: 1,
  },
  {
    id: 'road-model-xml',
    name: 'RoadModel.xml',
    kind: 'file',
    modifiedBy: 'Rakeshwar T',
    modifiedOn: 'Jan 29, 2026 01:36 AM',
    size: '1.03 MB',
    tags: '',
  },
];

export function connectFileById(fileId: string): ConnectFile | undefined {
  return CONNECT_SAMPLE_FILES.find((file) => file.id === fileId);
}