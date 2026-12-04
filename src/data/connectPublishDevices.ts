import type { DeviceCategory } from './devices';
import { devicesForProject } from './devices';

export type PublishAssignmentRow = {
  id: string;
  name: string;
  model: string;
  serialNumber: string;
  description: string;
  category: DeviceCategory;
  published: boolean;
};

/** Sample rows from Figma publish flow — used when a project has fewer than 18 devices. */
const PROTOTYPE_SUPPLEMENT: Omit<PublishAssignmentRow, 'published'>[] = [
  {
    id: 'publish-306-am',
    name: '306 After-Market',
    model: 'EC520',
    serialNumber: '2959J086YU',
    description: 'password: cat306am',
    category: 'Machine control',
  },
  {
    id: 'publish-312c',
    name: '312C GS520',
    model: 'EC520',
    serialNumber: '1639J126YU',
    description: '312C GS520',
    category: 'Machine control',
  },
  {
    id: 'publish-tsc7',
    name: 'TSC7 Controller',
    model: 'TSC7',
    serialNumber: 'DAD174600343',
    description: 'TSC7 DAD174600343 Password=tsc7',
    category: 'Data collectors',
  },
];

const PROTOTYPE_PUBLISHED_TARGET = 18;

export function publishAssignmentRows(projectId: string): PublishAssignmentRow[] {
  const fromProject: PublishAssignmentRow[] = devicesForProject(projectId).map((device) => ({
    id: device.id,
    name: device.name,
    model: device.model,
    serialNumber: device.serialNumber,
    description: device.description,
    category: device.category,
    published: true,
  }));

  const merged: PublishAssignmentRow[] = [...fromProject];
  for (const row of PROTOTYPE_SUPPLEMENT) {
    if (merged.length >= PROTOTYPE_PUBLISHED_TARGET) {
      break;
    }
    if (merged.some((existing) => existing.id === row.id)) {
      continue;
    }
    merged.push({ ...row, published: true });
  }

  while (merged.length < PROTOTYPE_PUBLISHED_TARGET) {
    const index = merged.length + 1;
    merged.push({
      id: `publish-placeholder-${index}`,
      name: `Site Device ${index}`,
      model: 'EC520',
      serialNumber: `PROTOTYPE${String(index).padStart(4, '0')}`,
      description: 'Prototype assignment row',
      category: 'Machine control',
      published: true,
    });
  }

  return merged.slice(0, PROTOTYPE_PUBLISHED_TARGET);
}

export function publishedAssignmentCount(rows: PublishAssignmentRow[]): number {
  return rows.filter((row) => row.published).length;
}