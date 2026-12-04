import type { ReactNode } from 'react';
import {
  ModusWcButton,
  ModusWcIcon,
  ModusWcTextarea,
  ModusWcTypography,
  ModusWcUtilityPanel,
} from '@trimble-oss/moduswebcomponents-react';

import type { Device } from '../../data/devices';
import { projectDeviceEquipmentIcon } from './projectDeviceEquipmentIcon';

type ProjectDeviceDetailsPanelProps = {
  device: Device;
  targetElement: HTMLElement | null;
  onClose: () => void;
};

type DetailRowProps = {
  label: string;
  zebra: boolean;
  children: ReactNode;
};

function designPublishedCount(deviceId: string): number {
  let sum = 0;
  for (let index = 0; index < deviceId.length; index += 1) {
    sum += deviceId.charCodeAt(index);
  }
  return (sum % 9) + 1;
}

function lastReportedLines(lastReported: string): { primary: string; secondary: string } {
  const parts = lastReported.split(',').map((part) => part.trim());
  if (parts.length >= 3 && /\d{4}/.test(parts[1])) {
    return { primary: `${parts[0]}, ${parts[1]}`, secondary: parts.slice(2).join(', ') };
  }

  return { primary: lastReported, secondary: '' };
}

function DetailRow({ label, zebra, children }: DetailRowProps) {
  return (
    <div
      className={
        zebra ? 'project-device-panel-row project-device-panel-row--zebra' : 'project-device-panel-row'
      }
    >
      <div className="project-device-panel-row-label">{label}</div>
      <div className="project-device-panel-row-value">{children}</div>
    </div>
  );
}

export function ProjectDeviceDetailsPanel({
  device,
  targetElement,
  onClose,
}: ProjectDeviceDetailsPanelProps) {
  const activeDesign =
    device.activeDesign?.trim() && device.activeDesign !== '—' ? device.activeDesign : '—';
  const reported = lastReportedLines(device.lastReported);
  const iconSrc = projectDeviceEquipmentIcon(device.model, device.category);

  return (
    <ModusWcUtilityPanel
      aria-label="Device details"
      backgroundOverlay={false}
      collapseOnClickOutside={false}
      customClass="project-device-panel"
      expanded
      pushContent
      targetElement={targetElement ?? undefined}
      onPanelClosed={onClose}
    >
      <div slot="header" className="project-device-panel-header">
        <ModusWcTypography hierarchy="h2" label={device.name} size="lg" weight="semibold">
          <span>{device.name}</span>
        </ModusWcTypography>
        <ModusWcButton
          aria-label="Close device details"
          color="tertiary"
          shape="square"
          size="md"
          variant="borderless"
          onButtonClick={onClose}
        >
          <ModusWcIcon decorative name="close" size="sm" />
        </ModusWcButton>
      </div>
      <div slot="body" className="project-device-panel-body">
        <>
            <div className="project-device-panel-hero">
              <div className="project-device-panel-avatar">
                <img alt="" height={88} src={iconSrc} width={88} />
              </div>
              <ModusWcTypography
                customClass="project-device-panel-device-name"
                hierarchy="p"
                label={device.name}
                size="lg"
              >
                {device.name}
              </ModusWcTypography>
            </div>

            <div className="project-device-panel-actions">
              <ModusWcButton
                aria-label="Show on map"
                color="tertiary"
                shape="square"
                size="sm"
                variant="borderless"
              >
                <ModusWcIcon decorative name="pin" size="sm" />
              </ModusWcButton>
              <ModusWcButton
                aria-label="Remove device"
                color="tertiary"
                shape="square"
                size="sm"
                variant="borderless"
              >
                <ModusWcIcon decorative name="delete" size="sm" />
              </ModusWcButton>
              <div className="project-device-panel-remote-action">
                <ModusWcButton
                  aria-label="Remote access options"
                  color="tertiary"
                  shape="square"
                  size="sm"
                  variant="borderless"
                >
                  <span
                    aria-hidden="true"
                    className={`project-device-panel-remote-icon project-device-panel-remote-icon--${device.remoteAccessStatus === 'available' ? 'yellow' : device.remoteAccessStatus === 'needsRegistration' || device.remoteAccessStatus === 'needsUpgrade' ? 'green' : 'grey'}`}
                  />
                </ModusWcButton>
                <ModusWcButton
                  aria-label="More remote options"
                  color="tertiary"
                  shape="square"
                  size="sm"
                  variant="borderless"
                >
                  <ModusWcIcon decorative name="caret_down" size="xs" />
                </ModusWcButton>
              </div>
            </div>

            <div className="project-device-panel-details">
              <DetailRow label="Active Design" zebra>
                <span>{activeDesign}</span>
              </DetailRow>
              <DetailRow label="Device Type" zebra={false}>
                <span>{device.model}</span>
              </DetailRow>
              <DetailRow label="Serial Number" zebra>
                <span>{device.serialNumber}</span>
              </DetailRow>
              <DetailRow label="Last Reported" zebra={false}>
                <span>
                  {reported.primary}
                  {reported.secondary ? (
                    <>
                      <br />
                      {reported.secondary}
                    </>
                  ) : null}
                </span>
              </DetailRow>
              <DetailRow label="Field Data" zebra>
                <button className="project-device-panel-link" type="button">
                  View
                </button>
              </DetailRow>
              <DetailRow label="Field Software" zebra={false}>
                <span>{device.currentFirmware}</span>
              </DetailRow>
              <DetailRow label="Warranty Date" zebra>
                <span>{device.warrantyDate}</span>
              </DetailRow>
              <DetailRow label="Design Published" zebra={false}>
                <span className="project-device-panel-published">
                  <span>{designPublishedCount(device.id)}</span>
                  <ModusWcButton
                    aria-label="Edit design published count"
                    color="tertiary"
                    shape="square"
                    size="sm"
                    variant="borderless"
                  >
                    <ModusWcIcon decorative name="pencil" size="xs" />
                  </ModusWcButton>
                </span>
              </DetailRow>
              <DetailRow label="Machine Playback" zebra>
                <button className="project-device-panel-link" type="button">
                  View Playback (Beta)
                </button>
              </DetailRow>
              <DetailRow label="Utilization Report" zebra={false}>
                <button className="project-device-panel-link" type="button">
                  View Report (Beta)
                </button>
              </DetailRow>
            </div>

            <div className="project-device-panel-description">
              <ModusWcTypography hierarchy="p" label="Description" size="xs">
                Description
              </ModusWcTypography>
              <ModusWcTextarea
                aria-label="Device description"
                customClass="project-device-panel-description-field"
                readonly
                resize="none"
                rows={3}
                value={device.description}
              />
              <ModusWcButton color="primary" customClass="project-device-panel-status-btn" size="sm" variant="filled">
                Status Message
              </ModusWcButton>
            </div>
        </>
      </div>
    </ModusWcUtilityPanel>
  );
}