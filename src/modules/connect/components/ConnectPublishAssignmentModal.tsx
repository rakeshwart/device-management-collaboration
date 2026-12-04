import type { ITab, ITableColumn } from '@trimble-oss/moduswebcomponents';
import {
  ModusWcButton,
  ModusWcCard,
  ModusWcIcon,
  ModusWcModal,
  ModusWcSwitch,
  ModusWcTable,
  ModusWcTextInput,
  ModusWcTabs,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';

import {
  publishedAssignmentCount,
  publishAssignmentRows,
  type PublishAssignmentRow,
} from '../../../data/connectPublishDevices';
import { PROJECT_RECORDS } from '../../../data/projects';
import {
  closeModusDialog,
  findModusDialog,
} from '../../device-management/components/modusDialog';
import { projectDeviceEquipmentIcon } from '../../project-devices/projectDeviceEquipmentIcon';

export const CONNECT_PUBLISH_ASSIGNMENT_MODAL_ID = 'connect-publish-assignment-modal';

type TableRow = PublishAssignmentRow & {
  selected: boolean;
  selectDisabled: boolean;
};

function isTableRow(row: unknown): row is TableRow {
  return typeof row === 'object' && row != null && 'id' in row && 'name' in row;
}

function readInputChecked(event: CustomEvent): boolean {
  const target = event.detail?.target;
  return target instanceof HTMLInputElement ? target.checked : false;
}

function readInputString(event: CustomEvent): string {
  const target = event.detail?.target;
  return target instanceof HTMLInputElement ? target.value : '';
}

function projectSubtitle(projectId: string, designVersion: string): string {
  const name = PROJECT_RECORDS.find((record) => record.id === projectId)?.name ?? projectId;
  return `${name} | ${designVersion}`;
}

function renderDeviceName(_value: unknown, row: unknown): HTMLElement {
  const wrap = document.createElement('span');
  wrap.className = 'connect-publish-device-name';
  if (!isTableRow(row)) {
    return wrap;
  }

  const icon = document.createElement('img');
  icon.alt = '';
  icon.src = projectDeviceEquipmentIcon(row.model, row.category);
  icon.width = 32;
  icon.height = 32;

  const label = document.createElement('span');
  label.textContent = row.name;

  wrap.append(icon, label);
  return wrap;
}

function renderSelectCheckbox(getRow: (row: unknown) => TableRow | null) {
  return (_value: unknown, row: unknown): HTMLElement => {
    const data = getRow(row);
    const wrap = document.createElement('div');
    wrap.className = 'connect-publish-select-cell';
    if (!data) {
      return wrap;
    }

    const checkbox = document.createElement('modus-wc-checkbox');
    checkbox.setAttribute('aria-label', `Select ${data.name}`);
    checkbox.setAttribute('data-device-id', data.id);
    if (data.selected) {
      checkbox.setAttribute('value', 'true');
    }
    if (data.selectDisabled) {
      checkbox.setAttribute('disabled', '');
    }

    wrap.append(checkbox);
    return wrap;
  };
}

type ConnectPublishAssignmentModalProps = {
  designVersion: string;
  open: boolean;
  projectId: string;
  onOpenChange: (open: boolean) => void;
};

export function ConnectPublishAssignmentModal({
  designVersion,
  open,
  projectId,
  onOpenChange,
}: ConnectPublishAssignmentModalProps) {
  const baseRows = useMemo(() => publishAssignmentRows(projectId), [projectId]);
  const publishedCount = useMemo(() => publishedAssignmentCount(baseRows), [baseRows]);

  const [activeTab, setActiveTab] = useState(1);
  const [publishToAll, setPublishToAll] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set(baseRows.map((row) => row.id)));


  const resetState = useCallback(() => {
    setActiveTab(1);
    setPublishToAll(true);
    setSearchQuery('');
    setSelectedIds(new Set(baseRows.map((row) => row.id)));
  }, [baseRows]);

  const requestClose = useCallback(() => {
    closeModusDialog(CONNECT_PUBLISH_ASSIGNMENT_MODAL_ID);
    onOpenChange(false);
  }, [onOpenChange]);

  useEffect(() => {
    if (!open) {
      closeModusDialog(CONNECT_PUBLISH_ASSIGNMENT_MODAL_ID);
      return;
    }

    resetState();

    let cancelled = false;
    let attempts = 0;

    const tryOpen = () => {
      if (cancelled) {
        return;
      }

      attempts += 1;
      const dialog = findModusDialog(CONNECT_PUBLISH_ASSIGNMENT_MODAL_ID);
      if (dialog && !dialog.open) {
        dialog.showModal();
        return;
      }

      if (!dialog && attempts < 12) {
        requestAnimationFrame(tryOpen);
      }
    };

    requestAnimationFrame(() => requestAnimationFrame(tryOpen));

    return () => {
      cancelled = true;
    };
  }, [open, resetState]);

  useEffect(() => {
    const dialog = findModusDialog(CONNECT_PUBLISH_ASSIGNMENT_MODAL_ID);
    if (!dialog) {
      return;
    }

    const onDialogClose = () => {
      onOpenChange(false);
    };

    dialog.addEventListener('close', onDialogClose);
    return () => dialog.removeEventListener('close', onDialogClose);
  }, [onOpenChange]);

  const filteredRows = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const tabRows =
      activeTab === 0
        ? baseRows.filter((row) => !row.published)
        : baseRows.filter((row) => row.published);

    if (!query) {
      return tabRows;
    }

    return tabRows.filter((row) => {
      const haystack = [row.name, row.model, row.serialNumber, row.description].join(' ').toLowerCase();
      return haystack.includes(query);
    });
  }, [activeTab, baseRows, searchQuery]);

  const tableData = useMemo<TableRow[]>(
    () =>
      filteredRows.map((row) => ({
        ...row,
        selected: publishToAll || selectedIds.has(row.id),
        selectDisabled: publishToAll,
      })),
    [filteredRows, publishToAll, selectedIds],
  );

  const columns = useMemo<ITableColumn[]>(
    () => [
      {
        id: 'selected',
        accessor: 'selected',
        header: '',
        sortable: false,
        cellRenderer: renderSelectCheckbox((row) => (isTableRow(row) ? row : null)),
      },
      {
        id: 'name',
        accessor: 'name',
        header: 'Device name',
        sortable: true,
        cellRenderer: renderDeviceName,
      },
      {
        id: 'model',
        accessor: 'model',
        header: 'Device type',
      },
      {
        id: 'serialNumber',
        accessor: 'serialNumber',
        header: 'Serial number',
      },
      {
        id: 'description',
        accessor: 'description',
        header: 'Description',
      },
    ],
    [],
  );

  const tabs = useMemo<ITab[]>(
    () => [{ label: 'Available' }, { label: `Published (${publishedCount})` }],
    [publishedCount],
  );

  useEffect(() => {
    if (!open || publishToAll) {
      return;
    }

    const onInputChange = (event: Event) => {
      const custom = event as CustomEvent;
      const target = custom.detail?.target;
      if (!(target instanceof HTMLInputElement) || target.type !== 'checkbox') {
        return;
      }

      const dialog = findModusDialog(CONNECT_PUBLISH_ASSIGNMENT_MODAL_ID);
      if (!dialog?.open || !event.composedPath().includes(dialog)) {
        return;
      }

      const checkboxHost = target.closest('modus-wc-checkbox');
      const deviceId = checkboxHost?.getAttribute('data-device-id');
      if (!deviceId) {
        return;
      }

      const checked = readInputChecked(custom);
      setSelectedIds((previous) => {
        const next = new Set(previous);
        if (checked) {
          next.add(deviceId);
        } else {
          next.delete(deviceId);
        }
        return next;
      });
    };

    document.addEventListener('inputChange', onInputChange);
    return () => document.removeEventListener('inputChange', onInputChange);
  }, [open, publishToAll]);

  const modal = (
    <ModusWcModal
      aria-label="Edit device assignment"
      customClass="connect-publish-assignment-modal"
      fullscreen
      modalId={CONNECT_PUBLISH_ASSIGNMENT_MODAL_ID}
      showClose
    >
      <div slot="content" className="connect-publish-assignment">
        <header className="connect-publish-assignment-intro">
          <ModusWcTypography hierarchy="h1" label="Edit Device Assignment" size="2xl">
            Edit Device Assignment
          </ModusWcTypography>
          <ModusWcTypography
            customClass="connect-publish-assignment-subtitle"
            hierarchy="p"
            label={projectSubtitle(projectId, designVersion)}
            size="sm"
          >
            {projectSubtitle(projectId, designVersion)}
          </ModusWcTypography>
        </header>

        <ModusWcTabs
          activeTabIndex={activeTab}
          aria-label="Device assignment tabs"
          customClass="connect-publish-assignment-tabs"
          size="sm"
          tabStyle="bordered"
          tabs={tabs}
          onTabChange={(event) => {
            setActiveTab(event.detail.newTab);
          }}
        />

        <ModusWcCard bordered padding="compact" customClass="connect-publish-assignment-card">
          <div className="connect-publish-assignment-card-inner">
            <ModusWcTypography hierarchy="h2" label="Assign Devices" size="lg" weight="semibold">
              Assign Devices
            </ModusWcTypography>

            <div className="connect-publish-assignment-toolbar">
              <ModusWcTypography hierarchy="p" label="Machine Control, Data Collectors" size="sm" weight="semibold">
                Machine Control, Data Collectors
              </ModusWcTypography>
              <ModusWcButton
                aria-label="Refresh device list"
                color="tertiary"
                shape="square"
                size="sm"
                variant="borderless"
              >
                <ModusWcIcon decorative name="refresh" size="xs" />
              </ModusWcButton>
            </div>

            <div className="connect-publish-assignment-switch-row">
              <ModusWcSwitch
                aria-label="Publish to all devices"
                size="sm"
                value={publishToAll}
                onInputChange={(event) => {
                  const allOn = readInputChecked(event);
                  setPublishToAll(allOn);
                  if (allOn) {
                    setSelectedIds(new Set(baseRows.map((row) => row.id)));
                  }
                }}
              />
              <ModusWcTypography hierarchy="p" label="Publish to all Devices" size="sm">
                Publish to all Devices
              </ModusWcTypography>
            </div>

            <div className="connect-publish-assignment-search">
              <ModusWcTextInput
                aria-label="Search devices"
                label="Search"
                placeholder="Search devices"
                value={searchQuery}
                onInputChange={(event) => {
                  setSearchQuery(readInputString(event));
                }}
              />
            </div>

            {activeTab === 0 && tableData.length === 0 ? (
              <ModusWcTypography
                customClass="connect-publish-assignment-empty"
                hierarchy="p"
                label="No devices are available to publish."
                size="sm"
              >
                No devices are available to publish.
              </ModusWcTypography>
            ) : (
              <div className="connect-publish-assignment-table">
                <ModusWcTable caption="Devices to publish" columns={columns} data={tableData} zebra />
              </div>
            )}
          </div>
        </ModusWcCard>
      </div>

      <div slot="footer" className="connect-publish-assignment-footer">
        <ModusWcButton color="tertiary" size="sm" variant="outlined" onButtonClick={requestClose}>
          Cancel
        </ModusWcButton>
        <ModusWcButton color="primary" size="sm" variant="filled" onButtonClick={requestClose}>
          <ModusWcIcon decorative name="upload" size="xs" />
          Publish
        </ModusWcButton>
      </div>
    </ModusWcModal>
  );

  return createPortal(modal, document.body);
}