import {
  ModusWcButton,
  ModusWcIcon,
  ModusWcTable,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import type { ITableColumn } from '@trimble-oss/moduswebcomponents';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';

import { CONNECT_SAMPLE_FILES, connectFileById, type ConnectFile } from '../../../data/connectFiles';
import { ConnectExplorerDetailsPanel } from '../components/ConnectExplorerDetailsPanel';

function isConnectFile(row: unknown): row is ConnectFile {
  return typeof row === 'object' && row != null && 'kind' in row && 'name' in row;
}

function renderFileName(value: unknown, row: unknown): HTMLElement {
  const kind = isConnectFile(row) ? row.kind : 'file';
  const wrap = document.createElement('span');
  wrap.className = 'connect-file-name';

  const icon = document.createElement('modus-wc-icon');
  icon.setAttribute('decorative', '');
  icon.setAttribute('name', kind === 'folder' ? 'folder_closed' : 'file');
  icon.setAttribute('size', 'sm');

  const label = document.createElement('span');
  label.textContent = typeof value === 'string' ? value : '';

  wrap.append(icon, label);
  return wrap;
}

const COLUMNS: ITableColumn[] = [
  {
    id: 'name',
    accessor: 'name',
    header: 'Name',
    sortable: true,
    cellRenderer: renderFileName,
  },
  {
    id: 'modifiedBy',
    accessor: 'modifiedBy',
    header: 'Modified by',
  },
  {
    id: 'modifiedOn',
    accessor: 'modifiedOn',
    header: 'Modified on',
  },
  {
    id: 'size',
    accessor: 'size',
    header: 'Size',
  },
  {
    id: 'tags',
    accessor: 'tags',
    header: 'Tags',
  },
];

export function ConnectDataPage() {
  const { projectId = '' } = useParams();
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [pushTarget, setPushTarget] = useState<HTMLElement | null>(null);
  const bindPushTarget = useCallback((node: HTMLDivElement | null) => {
    setPushTarget(node);
  }, []);

  useEffect(() => {
    setSelectedFileId(null);
  }, [projectId]);

  useEffect(() => {
    if (selectedFileId || !pushTarget) {
      return;
    }

    pushTarget.classList.remove('modus-wc-utility-panel-pushed', 'modus-wc-utility-panel-push-target');
  }, [selectedFileId, pushTarget]);

  const rows = useMemo(() => CONNECT_SAMPLE_FILES.map((file) => ({ ...file })), []);

  const selectedFile = useMemo(
    () => (selectedFileId ? (connectFileById(selectedFileId) ?? null) : null),
    [selectedFileId],
  );

  return (
    <div className="connect-explorer">
      <div className="connect-explorer-stage">
        <div ref={bindPushTarget} className="connect-explorer-push-target">
          <div className="connect-explorer-toolbar">
            <ModusWcTypography hierarchy="h1" label="Explorer" size="lg" weight="semibold">
              <span>Explorer</span>
            </ModusWcTypography>
            <div className="connect-explorer-actions">
              <ModusWcButton
                aria-label="Grid"
                aria-pressed="false"
                color="tertiary"
                shape="square"
                size="sm"
                variant="borderless"
              >
                <ModusWcIcon decorative name="view_grid" size="sm" />
              </ModusWcButton>
              <ModusWcButton
                aria-label="List"
                aria-pressed="true"
                color="tertiary"
                shape="square"
                size="sm"
                variant="outlined"
              >
                <ModusWcIcon decorative name="view_list" size="sm" />
              </ModusWcButton>
              <ModusWcButton
                aria-label="3D"
                aria-pressed="false"
                color="tertiary"
                size="sm"
                variant="borderless"
              >
                3D
              </ModusWcButton>
              <ModusWcButton
                aria-label="More"
                color="tertiary"
                shape="square"
                size="sm"
                variant="borderless"
              >
                <ModusWcIcon decorative name="more_vertical" size="sm" />
              </ModusWcButton>
              <span className="connect-explorer-add">
                <ModusWcButton color="primary" size="sm" variant="filled">
                  Add
                </ModusWcButton>
              </span>
            </div>
          </div>
          <div className="connect-explorer-list">
            <ModusWcTable
              caption="Explorer"
              columns={COLUMNS}
              data={rows}
              hover
              onRowClick={(event) => {
                const id = event.detail?.row?.id;
                if (typeof id === 'string') {
                  setSelectedFileId(id);
                }
              }}
            />
          </div>
        </div>
        {selectedFile ? (
          <ConnectExplorerDetailsPanel
            key={selectedFile.id}
            file={selectedFile}
            projectId={projectId}
            targetElement={pushTarget}
            onClose={() => setSelectedFileId(null)}
          />
        ) : null}
      </div>
    </div>
  );
}