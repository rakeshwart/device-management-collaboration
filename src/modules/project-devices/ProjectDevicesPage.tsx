import type { IBreadcrumb, ITableColumn } from '@trimble-oss/moduswebcomponents';
import {
  ModusWcBreadcrumbs,
  ModusWcButton,
  ModusWcIcon,
  ModusWcTable,
  ModusWcTextInput,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  deviceById,
  devicesForProject,
  type DeviceCategory,
  type RemoteAccessStatus,
} from '../../data/devices';
import { ProjectDeviceDetailsPanel } from './ProjectDeviceDetailsPanel';
import { ProjectDevicesMapView } from './ProjectDevicesMapView';
import { projectDeviceEquipmentIcon } from './projectDeviceEquipmentIcon';
import { PROJECT_RECORDS, projectBoundaryPositions } from '../../data/projects';
import { usePageTitle } from '../../hooks/usePageTitle';
import { connectDataPath } from '../connect/nav';

type ProjectProduct = 'connect' | 'worksmanager';

type ProjectDeviceRow = {
  id: string;
  name: string;
  description: string;
  activeDesign: string;
  lastReported: string;
  lastReportedAt: number;
  model: string;
  category: DeviceCategory;
  remoteAccessStatus: RemoteAccessStatus;
};

const PRODUCT_LABEL: Record<ProjectProduct, string> = {
  connect: 'Trimble Connect',
  worksmanager: 'Sitemanagement',
};

const PROJECTS_PATH: Record<ProjectProduct, string> = {
  connect: '/connect/projects',
  worksmanager: '/worksmanager/projects',
};

function reportedAt(value: string): number {
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function readInputValue(event: CustomEvent<InputEvent>): string {
  const target = event.detail?.target;
  if (target instanceof HTMLInputElement) {
    return target.value;
  }

  return '';
}

function isProjectDeviceRow(row: unknown): row is ProjectDeviceRow {
  return typeof row === 'object' && row != null && 'name' in row && 'model' in row;
}

type RemoteIconTone = 'grey' | 'yellow' | 'green';

function remoteIconTone(status: RemoteAccessStatus): RemoteIconTone {
  switch (status) {
    case 'available':
      return 'yellow';
    case 'needsRegistration':
    case 'needsUpgrade':
      return 'green';
    default:
      return 'grey';
  }
}

function remoteAriaLabel(status: RemoteAccessStatus): string {
  switch (status) {
    case 'available':
      return 'Remote access available';
    case 'needsRegistration':
      return 'Remote access needs registration';
    case 'needsUpgrade':
      return 'Remote access needs upgrade';
    case 'offline':
      return 'Remote access offline';
    default:
      return 'Remote access not available';
  }
}

function renderDeviceName(_value: unknown, row: unknown): HTMLElement {
  const wrap = document.createElement('span');
  wrap.className = 'project-devices-name';
  if (!isProjectDeviceRow(row)) {
    return wrap;
  }

  const icon = document.createElement('img');
  icon.alt = '';
  icon.src = projectDeviceEquipmentIcon(row.model, row.category);
  icon.width = 24;
  icon.height = 24;

  const label = document.createElement('span');
  label.textContent = row.name;

  wrap.append(icon, label);
  return wrap;
}

function renderLastReported(_value: unknown, row: unknown): string {
  return isProjectDeviceRow(row) ? row.lastReported : '';
}

function renderRemote(_value: unknown, row: unknown): HTMLElement {
  const wrap = document.createElement('span');
  if (!isProjectDeviceRow(row)) {
    return wrap;
  }

  const tone = remoteIconTone(row.remoteAccessStatus);
  wrap.className = `project-devices-remote project-devices-remote--${tone}`;
  wrap.setAttribute('role', 'img');
  wrap.setAttribute('aria-label', remoteAriaLabel(row.remoteAccessStatus));

  const icon = document.createElement('span');
  icon.className = 'project-devices-remote-icon';
  icon.setAttribute('aria-hidden', 'true');
  wrap.append(icon);
  return wrap;
}

const COLUMNS: ITableColumn[] = [
  {
    id: 'name',
    accessor: 'name',
    header: 'Device name',
    cellRenderer: renderDeviceName,
  },
  {
    id: 'description',
    accessor: 'description',
    header: 'Description',
  },
  {
    id: 'activeDesign',
    accessor: 'activeDesign',
    header: 'Active design',
  },
  {
    id: 'lastReported',
    accessor: 'lastReportedAt',
    header: 'Last reported',
    sortable: true,
    cellRenderer: renderLastReported,
  },
  {
    id: 'remote',
    accessor: 'remoteAccessStatus',
    header: 'Remote',
    cellRenderer: renderRemote,
  },
];

type ProjectDevicesView = 'list' | 'map';

type ProjectDevicesPageProps = {
  product: ProjectProduct;
  projectId: string;
};

export function ProjectDevicesPage({ product, projectId }: ProjectDevicesPageProps) {
  const navigate = useNavigate();
  const project = PROJECT_RECORDS.find((record) => record.id === projectId) ?? null;
  const [view, setView] = useState<ProjectDevicesView>('list');
  const [query, setQuery] = useState('');
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [pushTarget, setPushTarget] = useState<HTMLElement | null>(null);
  const bindPushTarget = useCallback((node: HTMLDivElement | null) => {
    setPushTarget(node);
  }, []);
  const appName = PRODUCT_LABEL[product];

  useEffect(() => {
    setSelectedDeviceId(null);
    setView('list');
  }, [projectId]);

  useEffect(() => {
    if (selectedDeviceId || !pushTarget) {
      return;
    }

    pushTarget.classList.remove('modus-wc-utility-panel-pushed', 'modus-wc-utility-panel-push-target');
  }, [selectedDeviceId, pushTarget]);

  const selectedDevice = useMemo(
    () => (selectedDeviceId ? (deviceById(selectedDeviceId) ?? null) : null),
    [selectedDeviceId],
  );

  usePageTitle(project ? 'Devices' : 'Project not found', appName);

  const crumbs = useMemo<IBreadcrumb[]>(() => {
    const items: IBreadcrumb[] = [{ label: 'Projects', url: PROJECTS_PATH[product] }];
    if (!project) {
      return items;
    }

    items.push(
      product === 'connect'
        ? { label: project.name, url: connectDataPath(project.id) }
        : { label: project.name },
    );
    items.push({ label: 'Devices' });
    return items;
  }, [product, project]);

  const filteredDevices = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return devicesForProject(projectId).filter((device) => {
      if (!needle) {
        return true;
      }

      return (
        device.name.toLowerCase().includes(needle) ||
        device.description.toLowerCase().includes(needle)
      );
    });
  }, [projectId, query]);

  const rows = useMemo(() => {
    return filteredDevices
      .map((device) => ({
        id: device.id,
        name: device.name,
        description: device.description,
        activeDesign: device.activeDesign?.trim() ? device.activeDesign : '—',
        lastReported: device.lastReported,
        lastReportedAt: device.lastReportedSort ?? reportedAt(device.lastReported),
        model: device.model,
        category: device.category,
        remoteAccessStatus: device.remoteAccessStatus,
      }))
      .sort((left, right) => right.lastReportedAt - left.lastReportedAt);
  }, [filteredDevices]);

  const selectDevice = useCallback((deviceId: string) => {
    setSelectedDeviceId(deviceId);
  }, []);

  const boundaryPositions = useMemo(
    () => projectBoundaryPositions(project?.address.geometry ?? ''),
    [project?.address.geometry],
  );

  if (!project) {
    return (
      <div className="project-devices">
        <ModusWcTypography hierarchy="h1" label="Project not found" size="xl">
          Project not found
        </ModusWcTypography>
        <ModusWcTypography
          customClass="app-muted"
          hierarchy="p"
          label="This project is not in the prototype."
        >
          This project is not in the prototype.
        </ModusWcTypography>
      </div>
    );
  }

  return (
    <div className="project-devices">
      <div className="project-devices-stage">
        <div ref={bindPushTarget} className="project-devices-push-target">
          <div
            className="contents"
            onClickCapture={(event) => {
              const link = (event.target as Element).closest('a[href]');
              if (
                !link ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              ) {
                return;
              }

              event.preventDefault();
              const href = link.getAttribute('href');
              if (href) {
                navigate(href);
              }
            }}
          >
            <ModusWcBreadcrumbs aria-label="Page path" items={crumbs} size="sm" />
          </div>
          <div className="project-devices-header">
            <div className="project-devices-title">
              <ModusWcTypography hierarchy="h1" label="Devices" size="lg" weight="semibold">
                <span>Devices</span>
              </ModusWcTypography>
              <div className="project-devices-search">
                <ModusWcTextInput
                  aria-label="Search for a device"
                  includeClear
                  placeholder="Search for a device"
                  size="sm"
                  type="search"
                  value={query}
                  onClearClick={() => setQuery('')}
                  onInputChange={(event) => setQuery(readInputValue(event))}
                />
              </div>
            </div>
            <div className="project-devices-toolbar">
              <ModusWcButton
                aria-label="List view"
                aria-pressed={view === 'list' ? 'true' : 'false'}
                color="tertiary"
                customClass="project-devices-view-toggle"
                shape="square"
                size="sm"
                variant="borderless"
                onButtonClick={() => setView('list')}
              >
                <ModusWcIcon decorative name="view_list" size="sm" />
              </ModusWcButton>
              <ModusWcButton
                aria-label="Map view"
                aria-pressed={view === 'map' ? 'true' : 'false'}
                color="tertiary"
                customClass="project-devices-view-toggle"
                shape="square"
                size="sm"
                variant="borderless"
                onButtonClick={() => setView('map')}
              >
                <ModusWcIcon decorative name="map" size="sm" />
              </ModusWcButton>
              <ModusWcButton
                aria-label="Filter"
                color="tertiary"
                shape="square"
                size="sm"
                variant="borderless"
              >
                <ModusWcIcon decorative name="filter" size="xs" />
              </ModusWcButton>
              <ModusWcButton
                aria-label="Columns"
                color="tertiary"
                shape="square"
                size="sm"
                variant="borderless"
              >
                <ModusWcIcon decorative name="columns" size="xs" />
              </ModusWcButton>
              <ModusWcButton
                aria-label="Upload"
                color="tertiary"
                shape="square"
                size="sm"
                variant="borderless"
              >
                <ModusWcIcon decorative name="upload" size="xs" />
              </ModusWcButton>
              <ModusWcButton color="primary" size="sm" variant="filled">
                <ModusWcIcon decorative name="add" size="xs" />
                Add
              </ModusWcButton>
            </div>
          </div>
          <div className="project-devices-body">
            {view === 'list' ? (
              <div className="project-devices-list">
                <ModusWcTable
                  caption="Devices"
                  columns={COLUMNS}
                  data={rows}
                  hover
                  onRowClick={(event) => {
                    const id = event.detail?.row?.id;
                    if (typeof id === 'string') {
                      selectDevice(id);
                    }
                  }}
                />
              </div>
            ) : (
              <div className="project-devices-map-wrap">
                <ProjectDevicesMapView
                  boundaryPositions={boundaryPositions}
                  devices={filteredDevices}
                  selectedDeviceId={selectedDeviceId}
                  onSelectDevice={selectDevice}
                />
              </div>
            )}
          </div>
        </div>
        {selectedDevice ? (
          <ProjectDeviceDetailsPanel
            key={selectedDevice.id}
            device={selectedDevice}
            targetElement={pushTarget}
            onClose={() => setSelectedDeviceId(null)}
          />
        ) : null}
      </div>
    </div>
  );
}
