import {
  ModusWcButton,
  ModusWcIcon,
  ModusWcPanel,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { navigateToProduct } from '../../../navigation/productNavigation';

import { AppProductEmblem } from '../../../components/layout/AppProductEmblem';
import { Viewer3dBrandLogo } from '../../../components/layout/ConnectProductBrandLogo';
import { PROJECT_RECORDS } from '../../../data/projects';
import { personaById } from '../../../experiments/config';
import { useExperiment } from '../../../experiments/ExperimentContext';
import { PRODUCTS } from '../../../products';

const KETTLEWELL = PROJECT_RECORDS.find((record) => record.id === 'wuhrHCBI7X4');

export function Viewer3dAppHeader() {
  const navigate = useNavigate();
  const { config } = useExperiment();
  const user = personaById(config.persona).user;
  const [appsMenuOpen, setAppsMenuOpen] = useState(false);
  const projectName = KETTLEWELL?.name ?? 'Kettlewell Drive - Site Cal';

  return (
    <header className="viewer3d-header">
      <div className="viewer3d-header-start">
        <ModusWcButton
          aria-label="Menu"
          color="tertiary"
          shape="square"
          size="md"
          variant="borderless"
        >
          <ModusWcIcon decorative name="menu" size="sm" />
        </ModusWcButton>
        <span className="viewer3d-header-divider" aria-hidden="true" />
        <div className="viewer3d-header-brand">
          <Viewer3dBrandLogo />
        </div>
        <span className="viewer3d-header-divider" aria-hidden="true" />
        <button className="viewer3d-project-select" type="button">
          <ModusWcTypography hierarchy="p" label={projectName} size="md" weight="semibold">
            {projectName}
          </ModusWcTypography>
          <ModusWcIcon decorative name="caret_down" size="sm" />
        </button>
      </div>
      <div className="viewer3d-header-end">
        <ModusWcButton aria-label="Search" color="tertiary" shape="square" size="md" variant="borderless">
          <ModusWcIcon decorative name="search" size="sm" />
        </ModusWcButton>
        <ModusWcButton
          aria-label="Notifications"
          color="tertiary"
          shape="square"
          size="md"
          variant="borderless"
        >
          <ModusWcIcon decorative name="notifications" size="sm" />
        </ModusWcButton>
        <ModusWcButton aria-label="Help" color="tertiary" shape="square" size="md" variant="borderless">
          <ModusWcIcon decorative name="info" size="sm" />
        </ModusWcButton>
        <ModusWcButton
          aria-expanded={appsMenuOpen}
          aria-label="Apps"
          color="tertiary"
          shape="square"
          size="md"
          variant="borderless"
          onButtonClick={() => setAppsMenuOpen((open) => !open)}
        >
          <ModusWcIcon decorative name="apps" size="sm" />
        </ModusWcButton>
        {appsMenuOpen ? (
          <div className="viewer3d-apps-menu">
            <ModusWcPanel aria-label="Products" floating height="auto" width="fit-content">
              <div slot="body" className="app-product-grid">
                {PRODUCTS.map((product) => {
                  const current = product.id === '3d-viewer';
                  return (
                    <ModusWcButton
                      key={product.id}
                      aria-current={current ? 'page' : undefined}
                      aria-label={product.label}
                      color="tertiary"
                      size="sm"
                      variant="borderless"
                      onButtonClick={() => {
                        navigateToProduct(navigate, product.id, product.homePath);
                        setAppsMenuOpen(false);
                      }}
                    >
                      <span className="app-product-tile">
                        <AppProductEmblem productId={product.id} />
                        <ModusWcTypography size="sm" label={product.label} />
                      </span>
                    </ModusWcButton>
                  );
                })}
              </div>
            </ModusWcPanel>
          </div>
        ) : null}
        <ModusWcButton
          aria-label={user.name}
          color="tertiary"
          shape="square"
          size="md"
          variant="borderless"
        >
          <span className="viewer3d-profile-initials" aria-hidden="true">
            {user.name
              .split(' ')
              .map((part) => part[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()}
          </span>
        </ModusWcButton>
      </div>
    </header>
  );
}