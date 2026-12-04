export type Viewer3dTreeRow = {
  id: string;
  label: string;
  depth: number;
  hasChevron?: boolean;
  icon?: 'drafting' | 'cube' | 'file';
  showAdd?: boolean;
};

/** Static Project Data tree (Figma 188:21888). */
export const VIEWER3D_PROJECT_TREE: Viewer3dTreeRow[] = [
  { id: 'drafting', label: 'Drafting Spaces', depth: 0, hasChevron: true, icon: 'drafting', showAdd: true },
  { id: 'models', label: 'Models', depth: 0, hasChevron: true, icon: 'cube' },
  { id: 'site-design', label: 'Site Design', depth: 1, hasChevron: true, icon: 'cube' },
  { id: 'surfaces', label: 'Surfaces', depth: 1, hasChevron: true, icon: 'cube' },
  { id: 'linework', label: 'Linework', depth: 1, icon: 'file' },
  { id: 'scan-ttm', label: 'Scan.TTM', depth: 2, icon: 'file' },
  { id: 'field-data', label: 'Field Data', depth: 0, hasChevron: true, icon: 'file' },
  { id: 'missions', label: 'Field Missions', depth: 1, hasChevron: true, icon: 'file' },
  { id: 'mission-01', label: 'Mission 2026-11-22', depth: 2, icon: 'file' },
  { id: 'mission-02', label: 'Mission 2026-11-18', depth: 2, icon: 'file' },
  { id: 'attachments', label: 'Attachments', depth: 0, icon: 'file' },
  { id: 'topics', label: 'Topics', depth: 0, hasChevron: true, icon: 'file' },
  { id: 'topic-01', label: 'Grading check – east pad', depth: 1, icon: 'file' },
  { id: 'clash', label: 'Clash Sets', depth: 0, icon: 'file' },
];