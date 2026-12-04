import type { ITableColumn } from '@trimble-oss/moduswebcomponents';
import { ModusWcCard, ModusWcTable, ModusWcTypography } from '@trimble-oss/moduswebcomponents-react';
import { useMemo } from 'react';

import { VENDOR_WORKSITE_ROWS } from '../../../data/vendorWorksites';
import {
  renderVendorBrand,
  renderVendorLinkStatus,
  renderVendorRowActions,
} from '../components/vendorWorksiteTableCells';

/** Design reference: https://www.figma.com/design/QZkMHz4HGhDN4paMqrkq4I/WM---Mixed-Fleet-Support---ISO?node-id=3982-51535 */
const FIGMA_NODE = '3982:51535';

const COLUMNS: ITableColumn[] = [
  {
    id: 'vendorId',
    accessor: 'vendorId',
    header: 'Vendor',
    sortable: true,
    cellRenderer: renderVendorBrand,
  },
  {
    id: 'linkStatus',
    accessor: 'linkStatus',
    header: 'Link Status',
    sortable: true,
    cellRenderer: renderVendorLinkStatus,
  },
  {
    id: 'linkCreated',
    accessor: 'linkCreated',
    header: 'Link Created',
    sortable: true,
  },
  { id: 'description', accessor: 'description', header: 'Description', sortable: false },
  { id: 'createdBy', accessor: 'createdBy', header: 'Created By', sortable: true },
  {
    id: 'actions',
    accessor: 'id',
    header: '',
    cellRenderer: () => renderVendorRowActions(),
  },
];

export function MixedFleetSettingsPage() {
  const rows = useMemo(() => VENDOR_WORKSITE_ROWS, []);

  return (
    <div className="connect-section connect-mixed-fleet" data-figma-node={FIGMA_NODE}>
      <ModusWcCard bordered customClass="connect-mixed-fleet-panel" padding="compact">
        <div className="connect-mixed-fleet-panel-body">
          <ModusWcTypography
            customClass="connect-mixed-fleet-heading"
            hierarchy="h1"
            label="Vendor worksites"
            size="xl"
          >
            <span>VENDOR WORKSITES</span>
          </ModusWcTypography>
          <div className="connect-mixed-fleet-table-wrap min-w-0">
            <ModusWcTable columns={COLUMNS} data={rows} />
          </div>
        </div>
      </ModusWcCard>
    </div>
  );
}