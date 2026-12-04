import { ModusWcButton, ModusWcDivider, ModusWcIcon } from '@trimble-oss/moduswebcomponents-react';

import viewportMap from '../../../assets/images/viewer3d-viewport.png';

export function Viewer3dViewport() {
  return (
    <div className="viewer3d-viewport">
      <img alt="" className="viewer3d-viewport-map" src={viewportMap} />
      <div className="viewer3d-map-toolbar">
        <ModusWcButton aria-label="Previous view" color="tertiary" shape="square" size="sm" variant="borderless">
          <ModusWcIcon decorative name="chevron_left" size="xs" />
        </ModusWcButton>
        <ModusWcButton aria-label="Next view" color="tertiary" shape="square" size="sm" variant="borderless">
          <ModusWcIcon decorative name="chevron_right" size="xs" />
        </ModusWcButton>
        <ModusWcDivider customClass="viewer3d-map-toolbar-divider" orientation="vertical" />
        <ModusWcButton aria-label="Pan" color="tertiary" shape="square" size="sm" variant="borderless">
          <ModusWcIcon decorative name="pan" size="xs" />
        </ModusWcButton>
        <ModusWcButton aria-label="Zoom" color="tertiary" shape="square" size="sm" variant="borderless">
          <ModusWcIcon decorative name="zoom_in" size="xs" />
        </ModusWcButton>
        <ModusWcDivider customClass="viewer3d-map-toolbar-divider" orientation="vertical" />
        <ModusWcButton aria-label="Orbit" color="tertiary" shape="square" size="sm" variant="borderless">
          <ModusWcIcon decorative name="3d_terrain" size="xs" />
        </ModusWcButton>
        <ModusWcDivider customClass="viewer3d-map-toolbar-divider" orientation="vertical" />
        <ModusWcButton aria-label="Measure" color="tertiary" shape="square" size="sm" variant="borderless">
          <ModusWcIcon decorative name="pin_straight" size="xs" />
        </ModusWcButton>
        <ModusWcDivider customClass="viewer3d-map-toolbar-divider" orientation="vertical" />
        <ModusWcButton aria-label="Share view" color="tertiary" shape="square" size="sm" variant="borderless">
          <ModusWcIcon decorative name="share" size="xs" />
        </ModusWcButton>
      </div>
    </div>
  );
}