import { ModusWcButton, ModusWcIcon, ModusWcTypography } from '@trimble-oss/moduswebcomponents-react';

import { VIEWER3D_PROJECT_TREE, type Viewer3dTreeRow } from '../../../data/viewer3dProjectTree';

function rowIcon(row: Viewer3dTreeRow) {
  switch (row.icon) {
    case 'cube':
      return 'cube';
    case 'drafting':
      return 'floorplan';
    default:
      return 'document';
  }
}

function TreeRow({ row }: { row: Viewer3dTreeRow }) {
  return (
    <div className="viewer3d-tree-row">
      <div className={`viewer3d-tree-row-inner viewer3d-tree-depth-${row.depth}`}>
        {row.hasChevron ? (
          <ModusWcIcon decorative name="caret_right" size="xs" />
        ) : (
          <span className="viewer3d-tree-chevron-spacer" aria-hidden="true" />
        )}
        <ModusWcIcon decorative name={rowIcon(row)} size="xs" />
        <ModusWcTypography customClass="viewer3d-tree-label" hierarchy="p" label={row.label} size="sm">
          {row.label}
        </ModusWcTypography>
        {row.showAdd ? (
          <ModusWcButton
            aria-label={`Add to ${row.label}`}
            color="tertiary"
            shape="square"
            size="sm"
            variant="borderless"
          >
            <ModusWcIcon decorative name="add" size="xs" />
          </ModusWcButton>
        ) : (
          <ModusWcButton
            aria-label={`Options for ${row.label}`}
            color="tertiary"
            shape="square"
            size="sm"
            variant="borderless"
          >
            <ModusWcIcon decorative name="more_vertical" size="xs" />
          </ModusWcButton>
        )}
      </div>
    </div>
  );
}

export function Viewer3dProjectPanel() {
  return (
    <aside className="viewer3d-panel" aria-label="Project Data">
      <div className="viewer3d-panel-header">
        <div className="viewer3d-panel-header-text">
          <ModusWcTypography hierarchy="h2" label="Project Data" size="lg" weight="semibold">
            Project Data
          </ModusWcTypography>
          <button className="viewer3d-panel-scope" type="button">
            <ModusWcTypography hierarchy="p" label="Everything in project" size="xs">
              Everything in project
            </ModusWcTypography>
            <ModusWcIcon decorative name="caret_down" size="xs" />
          </button>
        </div>
        <div className="viewer3d-panel-header-actions">
          <ModusWcButton aria-label="Add" color="tertiary" shape="square" size="sm" variant="borderless">
            <ModusWcIcon decorative name="add" size="sm" />
          </ModusWcButton>
          <ModusWcButton aria-label="Sort" color="tertiary" shape="square" size="sm" variant="borderless">
            <ModusWcIcon decorative name="sort" size="sm" />
          </ModusWcButton>
          <ModusWcButton aria-label="Search project data" color="tertiary" shape="square" size="sm" variant="borderless">
            <ModusWcIcon decorative name="search" size="sm" />
          </ModusWcButton>
        </div>
      </div>
      <div className="viewer3d-tree">
        {VIEWER3D_PROJECT_TREE.map((row) => (
          <TreeRow key={row.id} row={row} />
        ))}
      </div>
    </aside>
  );
}