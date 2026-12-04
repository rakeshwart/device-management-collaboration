import type { LogoName } from '@trimble-oss/moduswebcomponents';
import {
  ModusWcButton,
  ModusWcIcon,
  ModusWcMenu,
  ModusWcMenuItem,
  ModusWcNavbar,
  ModusWcPanel,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Fragment, memo, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';

import { AppProductEmblem } from '../../../components/layout/AppProductEmblem';
import { SiteManagementBrandLogo } from '../../../components/layout/SiteManagementBrandLogo';
import { NavIcon } from '../../../components/NavIcon';
import { PrototypeConfig } from '../../../components/layout/PrototypeConfig';
import { PROJECT_RECORDS } from '../../../data/projects';
import { activeProductSideNav, personaById } from '../../../experiments/config';
import { useExperiment } from '../../../experiments/ExperimentContext';
import { usePageTitle } from '../../../hooks/usePageTitle';
import { navigateToProduct } from '../../../navigation/productNavigation';
import { PRODUCTS, productById, type ProductId } from '../../../products';
import {
  CONNECT_PROJECT_RAIL,
  SITE_MANAGEMENT_SITE_CONFIGURATION_RAIL_ID,
  connectDataMenuLabel,
  connectDataPath,
  connectProjectBase,
  connectProjectsListPath,
  connectSectionPath,
  connectSettingsPath,
  connectSiteConfigurationMenuLabel,
  isSiteManagementSiteConfigurationTopLevel,
  settingsRailItems,
  type ConnectPathProduct,
} from '../nav';


function sectionFromPath(
  pathname: string,
  projectId: string,
  product: ConnectPathProduct,
): string {
  const prefix = `${connectProjectBase(product, projectId)}/`;
  if (!pathname.startsWith(prefix)) {
    return '';
  }

  return pathname.slice(prefix.length).split('/')[0] ?? '';
}

const DATA_ITEMS = CONNECT_PROJECT_RAIL.filter((item) => item.group === 'data');
const SECTION_ITEMS = CONNECT_PROJECT_RAIL.filter((item) => item.group === 'section');
function applyRailVisibility(
  menu: HTMLElement,
  checked: ReadonlySet<string>,
  product: ConnectPathProduct,
) {
  menu.querySelectorAll<HTMLElement>('[data-rail-id]').forEach((item) => {
    const id = item.dataset.railId ?? '';
    item.classList.toggle('connect-rail-item-hidden', !checked.has(id));
  });
  const showDataSubmenu =
    product !== 'worksmanager' && DATA_ITEMS.some((item) => checked.has(item.id));
  const showSettings = settingsRailItems(product).some((item) => checked.has(item.id));
  menu
    .querySelector<HTMLElement>('[data-rail-group="data"]')
    ?.classList.toggle('connect-rail-item-hidden', !showDataSubmenu);
  menu
    .querySelector<HTMLElement>('[data-rail-group="settings"]')
    ?.classList.toggle('connect-rail-item-hidden', !showSettings);
}

function railHostHidden(event: CustomEvent<{ value?: string }>): boolean {
  const host = event.currentTarget;
  return host instanceof HTMLElement && host.classList.contains('connect-rail-item-hidden');
}

const ConnectProjectRail = memo(function ConnectProjectRail({
  menuRef,
  product,
  projectId,
  projectName,
  section,
  setting,
}: {
  menuRef: RefObject<HTMLElement | null>;
  product: ConnectPathProduct;
  projectId: string;
  projectName: string;
  section: string;
  setting: string;
}) {
  const navigate = useNavigate();
  const [settingsOpen, setSettingsOpen] = useState(setting.length > 0);

  const settingsMenuItems = settingsRailItems(product);
  const siteConfigTopLevel = isSiteManagementSiteConfigurationTopLevel(product);
  const siteConfigRailItem = CONNECT_PROJECT_RAIL.find(
    (item) => item.id === SITE_MANAGEMENT_SITE_CONFIGURATION_RAIL_ID,
  );

  useEffect(() => {
    if (setting && !(siteConfigTopLevel && setting === 'site-configurations')) {
      setSettingsOpen(true);
    }
  }, [setting, siteConfigTopLevel]);

  return (
    <ModusWcMenu ref={menuRef} aria-label={projectName} size="md">
      <ModusWcMenuItem
        label="All Projects"
        size="md"
        value="projects"
        onItemSelect={(event) => {
          if (event.detail?.value === 'projects') {
            navigate(connectProjectsListPath(product));
          }
        }}
      >
        <NavIcon icon={{ type: 'modus', name: 'arrow_back' }} />
      </ModusWcMenuItem>
      {product === 'worksmanager' ? (
        <>
          <ModusWcMenuItem
            customClass={section === 'data' ? 'connect-nav-current' : undefined}
            data-rail-id="explorer"
            label={connectDataMenuLabel(product)}
            selected={section === 'data'}
            size="md"
            value="data"
            onItemSelect={(event) => {
              if (!railHostHidden(event) && event.detail?.value === 'data') {
                navigate(connectDataPath(projectId, product));
              }
            }}
          >
            <NavIcon icon={{ type: 'modus', name: 'folder_open' }} />
          </ModusWcMenuItem>
          {DATA_ITEMS.filter((item) => item.id !== 'explorer').map((item) => {
            const current = section === item.value;
            return (
              <ModusWcMenuItem
                key={item.id}
                customClass={current ? 'connect-nav-current' : undefined}
                data-rail-id={item.id}
                label={item.label}
                selected={current}
                size="md"
                value={item.value}
                onItemSelect={(event) => {
                  if (!railHostHidden(event) && event.detail?.value === item.value) {
                    navigate(connectSectionPath(projectId, item.value, product));
                  }
                }}
              >
                <NavIcon icon={{ type: 'modus', name: item.icon }} />
              </ModusWcMenuItem>
            );
          })}
        </>
      ) : (
        <ModusWcMenuItem data-rail-group="data" hasSubmenu label="Data" size="md" value="data">
          <NavIcon icon={{ type: 'modus', name: 'folder_closed' }} />
          <ul className="modus-wc-menu-dropdown modus-wc-menu-dropdown-show">
            {DATA_ITEMS.map((item) => {
              const explorer = item.id === 'explorer';
              const current = explorer ? section === 'data' : section === item.value;
              return (
                <ModusWcMenuItem
                  key={item.id}
                  customClass={current ? 'connect-nav-current' : undefined}
                  data-rail-id={item.id}
                  label={item.label}
                  selected={current}
                  size="md"
                  value={item.value}
                  onItemSelect={(event) => {
                    if (railHostHidden(event) || event.detail?.value !== item.value) {
                      return;
                    }
                    navigate(
                      explorer
                        ? connectDataPath(projectId, product)
                        : connectSectionPath(projectId, item.value, product),
                    );
                  }}
                >
                  <NavIcon icon={{ type: 'modus', name: item.icon }} />
                </ModusWcMenuItem>
              );
            })}
          </ul>
        </ModusWcMenuItem>
      )}
      {SECTION_ITEMS.map((item) => {
        const current = section === item.value;
        return (
          <Fragment key={item.id}>
            <ModusWcMenuItem
              customClass={current ? 'connect-nav-current' : undefined}
              data-rail-id={item.id}
              label={item.label}
              selected={current}
              size="md"
              value={item.value}
              onItemSelect={(event) => {
                if (!railHostHidden(event) && event.detail?.value === item.value) {
                  navigate(connectSectionPath(projectId, item.value, product));
                }
              }}
            >
              <NavIcon icon={{ type: 'modus', name: item.icon }} />
            </ModusWcMenuItem>
            {siteConfigTopLevel && item.id === 'devices' && siteConfigRailItem ? (
              <ModusWcMenuItem
                customClass={
                  setting === siteConfigRailItem.value ? 'connect-nav-current' : undefined
                }
                data-rail-id={siteConfigRailItem.id}
                label={connectSiteConfigurationMenuLabel(product)}
                selected={setting === siteConfigRailItem.value}
                size="md"
                value={siteConfigRailItem.value}
                onItemSelect={(event) => {
                  if (!railHostHidden(event) && event.detail?.value === siteConfigRailItem.value) {
                    navigate(connectSettingsPath(projectId, siteConfigRailItem.value, product));
                  }
                }}
              >
                <NavIcon icon={{ type: 'modus', name: siteConfigRailItem.icon }} />
              </ModusWcMenuItem>
            ) : null}
          </Fragment>
        );
      })}
      <ModusWcMenuItem data-rail-group="settings" hasSubmenu label="Settings" size="md" value="settings" onItemSelect={(event) => {
        if (event.target !== event.currentTarget) {
          return;
        }
        if (event.detail?.value === 'settings') {
          setSettingsOpen((open) => !open);
        }
      }}>
        <NavIcon icon={{ type: 'modus', name: 'settings' }} />
        <ul
          className={
            settingsOpen
              ? 'modus-wc-menu-dropdown modus-wc-menu-dropdown-show'
              : 'modus-wc-menu-dropdown'
          }
        >
          {settingsMenuItems.map((item) => {
            const current = setting === item.value;
            return (
              <ModusWcMenuItem
                key={item.id}
                customClass={current ? 'connect-nav-current' : undefined}
                data-rail-id={item.id}
                label={item.label}
                selected={current}
                size="md"
                value={item.value}
                onItemSelect={(event) => {
                  if (!railHostHidden(event) && event.detail?.value === item.value) {
                    setSettingsOpen(true);
                    navigate(connectSettingsPath(projectId, item.value, product));
                  }
                }}
              >
                <NavIcon icon={{ type: 'modus', name: item.icon }} />
              </ModusWcMenuItem>
            );
          })}
        </ul>
      </ModusWcMenuItem>
    </ModusWcMenu>
  );
});

function settingFromPath(
  pathname: string,
  projectId: string,
  product: ConnectPathProduct,
): string {
  const prefix = `${connectProjectBase(product, projectId)}/settings/`;
  if (!pathname.startsWith(prefix)) {
    return '';
  }

  return pathname.slice(prefix.length).split('/')[0] ?? '';
}

type ConnectProjectShellProps = {
  product: ConnectPathProduct;
};

export function ConnectProjectShell({ product }: ConnectProjectShellProps) {
  const shellProductId: ProductId = product === 'worksmanager' ? 'worksmanager' : 'connect';
  const { projectId = '' } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { config } = useExperiment();
  const project = PROJECT_RECORDS.find((record) => record.id === projectId) ?? null;
  const section = sectionFromPath(location.pathname, projectId, product);
  const setting = settingFromPath(location.pathname, projectId, product);
  const checkedIds = activeProductSideNav(config, shellProductId);
  const menuRef = useRef<HTMLElement>(null);
  const userCard = personaById(config.persona).user;
  const [appsMenuOpen, setAppsMenuOpen] = useState(false);
  const productLabel = productById(shellProductId).label;
  const isSiteManagement = product === 'worksmanager';
  const navbarLogo: LogoName = isSiteManagement ? 'trimble' : 'connect';

  useLayoutEffect(() => {
    const menu = menuRef.current;
    if (!menu) {
      return;
    }
    applyRailVisibility(menu, new Set(checkedIds), product);
  }, [checkedIds, product]);
  usePageTitle(project?.name ?? 'Project not found', productLabel);

  if (!project) {
    return (
      <div className="connect-project-missing">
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
        <ModusWcButton
          color="primary"
          size="sm"
          variant="filled"
          onButtonClick={() => navigate(connectProjectsListPath(product))}
        >
          All projects
        </ModusWcButton>
      </div>
    );
  }

  return (
    <div className="connect-project-shell">
      <ModusWcNavbar
        appsMenuOpen={appsMenuOpen}
        customClass={`app-shell-navbar connect-project-navbar sticky top-0${isSiteManagement ? ' connect-project-navbar--site-management' : ''}`}
        logoName={navbarLogo}
        mainMenuOpen={false}
        userCard={userCard}
        visibility={{
          ai: false,
          apps: true,
          help: true,
          logo: !isSiteManagement,
          mainMenu: true,
          notifications: false,
          search: true,
          searchInput: false,
          user: true,
        }}
        onAppsMenuOpenChange={(event) => {
          setAppsMenuOpen(Boolean(event.detail));
        }}
      >
        <div slot="start" className="connect-project-start">
          {isSiteManagement ? (
            <div aria-label="Site Management" className="connect-site-management-logo">
              <SiteManagementBrandLogo />
            </div>
          ) : null}
          <div className="connect-project-heading">
            <ModusWcTypography label={project.name} size="md">
              <span>{project.name}</span>
            </ModusWcTypography>
            <ModusWcIcon decorative name="expand_more" size="sm" />
          </div>
        </div>
        <div slot="center" hidden />
        <div slot="apps">
          <ModusWcPanel aria-label="Products" floating height="auto" width="fit-content">
            <div slot="body" className="app-product-grid">
              {PRODUCTS.map((entry) => (
                <ModusWcButton
                  key={entry.id}
                  aria-current={entry.id === shellProductId ? 'page' : undefined}
                  aria-label={entry.label}
                  color="tertiary"
                  size="sm"
                  variant="borderless"
                  onButtonClick={() => {
                    navigateToProduct(navigate, entry.id, entry.homePath);
                    setAppsMenuOpen(false);
                  }}
                >
                  <span className="app-product-tile">
                    <AppProductEmblem productId={entry.id} />
                    <ModusWcTypography size="sm" label={entry.label} />
                  </span>
                </ModusWcButton>
              ))}
            </div>
          </ModusWcPanel>
        </div>
        <div slot="end" className="flex items-center gap-1">
          <PrototypeConfig />
        </div>
      </ModusWcNavbar>
      <div className="connect-project-body">
        <aside className="connect-project-rail">
          <ConnectProjectRail
            menuRef={menuRef}
            product={product}
            projectId={project.id}
            projectName={project.name}
            section={section}
            setting={setting}
          />
        </aside>
        <main id="connect-project-main" tabIndex={-1} className="connect-project-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export function ConnectProjectShellRoute() {
  return <ConnectProjectShell product="connect" />;
}

export function SiteManagementProjectShellRoute() {
  return <ConnectProjectShell product="worksmanager" />;
}
