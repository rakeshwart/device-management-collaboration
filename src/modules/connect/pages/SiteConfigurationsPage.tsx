import type { ISelectOption } from '@trimble-oss/moduswebcomponents';
import {
  ModusWcButton,
  ModusWcCard,
  ModusWcIcon,
  ModusWcSelect,
  ModusWcSwitch,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { useState } from 'react';

import {
  AVOIDANCE_ZONE_AVAILABILITY,
  MOCK_AVOIDANCE_ZONES,
  OTHER_CONFIG_FILE_TYPES,
} from '../../../data/siteConfigurationFiles';

const AVAILABILITY_OPTIONS: ISelectOption[] = AVOIDANCE_ZONE_AVAILABILITY.map(
  (option) => ({ value: option.value, label: option.label }),
);

function readSwitchChecked(event: CustomEvent<InputEvent>): boolean {
  const target = event.detail?.target;
  if (target instanceof HTMLInputElement) {
    return Boolean(target.checked);
  }
  return false;
}

function readSelectValue(event: CustomEvent<InputEvent>): string {
  const target = event.detail?.target;
  if (target instanceof HTMLSelectElement || target instanceof HTMLInputElement) {
    return target.value;
  }
  return '';
}

export function SiteConfigurationsPage() {
  const [availability, setAvailability] = useState('available');
  const [autoApproval, setAutoApproval] = useState(false);

  return (
    <div className="connect-section connect-site-config">
      <ModusWcTypography hierarchy="h1" label="Site Configurations" size="2xl">
        <span>Site Configurations</span>
      </ModusWcTypography>

      <div className="connect-site-config-details">
        <ModusWcCard
          bordered
          customClass="connect-site-config-avoidance"
          padding="compact"
        >
          <div className="connect-site-config-card-body">
            <div className="connect-site-config-card-header">
              <div className="connect-site-config-card-title-row">
                <ModusWcTypography
                  customClass="connect-site-config-section-title app-muted"
                  hierarchy="h2"
                  label="Avoidance Zone"
                  size="lg"
                >
                  <span>Avoidance Zone</span>
                </ModusWcTypography>
                <ModusWcSelect
                  aria-label="Avoidance zone availability"
                  customClass="connect-site-config-availability"
                  label=""
                  options={AVAILABILITY_OPTIONS}
                  size="sm"
                  value={availability}
                  onInputChange={(event) => {
                    setAvailability(readSelectValue(event));
                  }}
                />
              </div>
              <div className="connect-site-config-actions">
                <ModusWcButton
                  aria-label="Open avoidance zones in 3D"
                  color="primary"
                  size="xs"
                  variant="filled"
                  onButtonClick={() => undefined}
                >
                  3D
                </ModusWcButton>
                <ModusWcButton
                  aria-label="Download avoidance zones"
                  color="primary"
                  shape="square"
                  size="sm"
                  variant="filled"
                  onButtonClick={() => undefined}
                >
                  <ModusWcIcon decorative name="download" size="xs" />
                </ModusWcButton>
                <ModusWcButton
                  aria-label="Add avoidance zone"
                  color="primary"
                  shape="square"
                  size="sm"
                  variant="filled"
                  onButtonClick={() => undefined}
                >
                  <ModusWcIcon decorative name="add" size="xs" />
                </ModusWcButton>
              </div>
            </div>

            <div className="connect-site-config-switch-row">
              <ModusWcSwitch
                aria-label="Enable auto approval from field"
                size="sm"
                value={autoApproval}
                onInputChange={(event) => {
                  setAutoApproval(readSwitchChecked(event));
                }}
              />
              <ModusWcTypography hierarchy="p" label="Enable auto approval from field" size="sm">
                <span>Enable auto approval from field</span>
              </ModusWcTypography>
            </div>

            <div className="connect-site-config-zone-list" role="list">
              {MOCK_AVOIDANCE_ZONES.map((zone) => (
                <button
                  key={zone.id}
                  className="connect-site-config-zone-item"
                  role="listitem"
                  type="button"
                >
                  <span className="connect-site-config-zone-name">{zone.name}</span>
                  <span className="connect-site-config-zone-meta">{zone.lastModifiedLabel}</span>
                </button>
              ))}
            </div>
          </div>
        </ModusWcCard>

        <ModusWcCard
          bordered
          customClass="connect-site-config-others"
          padding="compact"
        >
          <div className="connect-site-config-card-body connect-site-config-card-body--others">
            <ModusWcTypography
              customClass="connect-site-config-others-heading"
              hierarchy="h2"
              label="Config files"
              size="md"
            >
              <span>Config files</span>
            </ModusWcTypography>

            <div className="connect-site-config-other-list" role="list">
              {OTHER_CONFIG_FILE_TYPES.map((configType) => (
                <div
                  key={configType.id}
                  className="connect-site-config-other-row"
                  role="listitem"
                >
                  <div className="connect-site-config-other-main">
                    <ModusWcIcon
                      customClass="connect-site-config-other-icon"
                      decorative
                      name={configType.iconName}
                      size="lg"
                    />
                    <div className="connect-site-config-other-copy min-w-0">
                      <ModusWcTypography
                        customClass="connect-site-config-other-title"
                        hierarchy="h3"
                        label={configType.title}
                        size="lg"
                      >
                        <span>{configType.title}</span>
                      </ModusWcTypography>
                      <ModusWcTypography
                        customClass="connect-site-config-other-extensions"
                        hierarchy="p"
                        label={configType.extensionsLabel}
                        size="xs"
                      >
                        <span>{configType.extensionsLabel}</span>
                      </ModusWcTypography>
                    </div>
                  </div>
                  <ModusWcButton
                    aria-label={`Add ${configType.title}`}
                    color="primary"
                    shape="square"
                    size="sm"
                    variant="borderless"
                    onButtonClick={() => undefined}
                  >
                    <ModusWcIcon decorative name="add_circle" size="md" />
                  </ModusWcButton>
                </div>
              ))}
            </div>
          </div>
        </ModusWcCard>
      </div>
    </div>
  );
}