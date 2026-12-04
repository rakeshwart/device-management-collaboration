import type { ReactNode } from 'react';
import { useState } from 'react';
import {
  ModusWcButton,
  ModusWcIcon,
  ModusWcTextarea,
  ModusWcTypography,
  ModusWcUtilityPanel,
} from '@trimble-oss/moduswebcomponents-react';

import designSyncAvatar from '../../../assets/images/connect-design-sync-avatar.png';
import trbFilePreview from '../../../assets/custom-icons/connect-trb-file-preview.svg';
import type { ConnectFile } from '../../../data/connectFiles';
import { ConnectPublishAssignmentModal } from './ConnectPublishAssignmentModal';

type ConnectExplorerDetailsPanelProps = {
  file: ConnectFile;
  projectId: string;
  targetElement: HTMLElement | null;
  onClose: () => void;
};

type DetailFieldProps = {
  label: string;
  children: ReactNode;
};

function DetailField({ label, children }: DetailFieldProps) {
  return (
    <div className="connect-explorer-detail-field">
      <ModusWcTypography
        customClass="connect-explorer-detail-label"
        hierarchy="p"
        label={label}
        size="xs"
      >
        {label}
      </ModusWcTypography>
      <div className="connect-explorer-detail-value">{children}</div>
    </div>
  );
}

function auditLine(on: string, by: string): string {
  return `${on} By ${by}`;
}

function isTrbFile(file: ConnectFile): boolean {
  return file.kind === 'file' && file.name.toLowerCase().endsWith('.trb');
}

function panelTitle(file: ConnectFile): string {
  return file.designSync?.title ?? file.name;
}

export function ConnectExplorerDetailsPanel({
  file,
  projectId,
  targetElement,
  onClose,
}: ConnectExplorerDetailsPanelProps) {
  const [publishOpen, setPublishOpen] = useState(false);
  const version = file.version ?? 1;
  const createdOn = file.createdOn ?? file.modifiedOn;
  const createdBy = file.createdBy ?? file.modifiedBy;
  const isFile = file.kind === 'file';
  const isFolder = file.kind === 'folder';
  const showActionToolbar = isFile || isFolder;
  const designSync = file.designSync;

  return (
    <>
    <ModusWcUtilityPanel
      aria-label="File details"
      backgroundOverlay={false}
      collapseOnClickOutside={false}
      customClass="connect-explorer-file-panel"
      expanded
      pushContent
      targetElement={targetElement ?? undefined}
      onPanelClosed={onClose}
    >
      <div slot="header" className="connect-explorer-file-panel-header">
        <ModusWcTypography
          customClass="connect-explorer-file-panel-title"
          hierarchy="h2"
          label={panelTitle(file)}
          size="xs"
          weight="semibold"
        >
          <span>{panelTitle(file)}</span>
        </ModusWcTypography>
        <div className="connect-explorer-file-panel-header-actions">
          {isFile && !designSync ? (
            <ModusWcButton
              aria-label="Edit file"
              color="tertiary"
              shape="square"
              size="md"
              variant="borderless"
            >
              <ModusWcIcon decorative name="pencil" size="sm" />
            </ModusWcButton>
          ) : null}
          <ModusWcButton
            aria-label="Close file details"
            color="tertiary"
            shape="square"
            size="md"
            variant="borderless"
            onButtonClick={onClose}
          >
            <ModusWcIcon decorative name="close" size="sm" />
          </ModusWcButton>
        </div>
      </div>

      <div slot="body" className="connect-explorer-file-panel-body">
        <div className="connect-explorer-file-preview">
          {designSync ? (
            <div className="connect-explorer-design-avatar">
              <img alt="" height={88} src={designSyncAvatar} width={88} />
            </div>
          ) : isTrbFile(file) ? (
            <img alt="" className="connect-explorer-file-preview-image" src={trbFilePreview} />
          ) : (
            <ModusWcIcon
              decorative
              name={file.kind === 'folder' ? 'folder_closed' : 'file'}
              size="lg"
            />
          )}
        </div>

        {showActionToolbar ? (
          <div className="connect-explorer-file-actions">
            <ModusWcButton
              color="tertiary"
              customClass="connect-explorer-view-btn"
              size="sm"
              variant="filled"
            >
              View
            </ModusWcButton>
            {isFile ? (
              <ModusWcButton
                color="primary"
                size="sm"
                variant="filled"
                onButtonClick={() => setPublishOpen(true)}
              >
                <ModusWcIcon decorative name="upload" size="xs" />
                Publish
              </ModusWcButton>
            ) : null}
            {isFile && designSync ? (
              <div className="connect-explorer-file-icon-actions">
                <ModusWcButton
                  aria-label="Archive"
                  color="tertiary"
                  shape="square"
                  size="sm"
                  variant="borderless"
                >
                  <ModusWcIcon decorative name="archive" size="xs" />
                </ModusWcButton>
                <ModusWcButton
                  aria-label="Delete"
                  color="tertiary"
                  shape="square"
                  size="sm"
                  variant="borderless"
                >
                  <ModusWcIcon decorative name="delete" size="xs" />
                </ModusWcButton>
                <ModusWcButton
                  aria-label="Download"
                  color="tertiary"
                  shape="square"
                  size="sm"
                  variant="borderless"
                >
                  <ModusWcIcon decorative name="download" size="xs" />
                </ModusWcButton>
              </div>
            ) : null}
            {isFile && !designSync ? (
              <div className="connect-explorer-file-icon-actions">
                <ModusWcButton
                  aria-label="Permissions"
                  color="tertiary"
                  shape="square"
                  size="sm"
                  variant="borderless"
                >
                  <ModusWcIcon decorative name="group" size="xs" />
                </ModusWcButton>
                <ModusWcButton
                  aria-label="Share"
                  color="tertiary"
                  shape="square"
                  size="sm"
                  variant="borderless"
                >
                  <ModusWcIcon decorative name="share" size="xs" />
                </ModusWcButton>
                <ModusWcButton
                  aria-label="More options"
                  color="tertiary"
                  shape="square"
                  size="sm"
                  variant="borderless"
                >
                  <ModusWcIcon decorative name="more_vertical" size="xs" />
                </ModusWcButton>
              </div>
            ) : null}
          </div>
        ) : null}

        <section className="connect-explorer-file-section">
          <div className="connect-explorer-file-section-heading">
            <ModusWcTypography hierarchy="h3" label="Details" size="sm" weight="semibold">
              Details
            </ModusWcTypography>
          </div>
          <div className="connect-explorer-file-section-content">
            {designSync ? (
              <>
                <div className="connect-explorer-design-card">
                  <div className="connect-explorer-design-card-main">
                    <ModusWcTypography
                      customClass="connect-explorer-design-card-heading"
                      hierarchy="p"
                      label={designSync.designHeading}
                      size="lg"
                      weight="semibold"
                    >
                      {designSync.designHeading}
                    </ModusWcTypography>
                    <ModusWcTypography
                      customClass="app-muted connect-explorer-design-card-file"
                      hierarchy="p"
                      label={designSync.designFileName}
                      size="xs"
                    >
                      {designSync.designFileName}
                    </ModusWcTypography>
                  </div>
                  <ModusWcButton
                    aria-label="Download design file"
                    color="tertiary"
                    shape="square"
                    size="md"
                    variant="borderless"
                  >
                    <ModusWcIcon decorative name="download" size="sm" />
                  </ModusWcButton>
                </div>
                <button className="connect-explorer-archived-link" type="button">
                  View archived versions
                </button>
                <DetailField label="Design Publish Status">
                  <span className="connect-explorer-status-row">
                    {designSync.publishStatus}
                    <ModusWcIcon decorative name="check_circle" size="sm" customClass="connect-explorer-status-success" />
                  </span>
                </DetailField>
                <DetailField label="Published to Devices">
                  <span className="connect-explorer-status-row">
                    {designSync.publishedToDevices}
                    <ModusWcButton
                      aria-label="Edit published devices"
                      color="tertiary"
                      shape="square"
                      size="sm"
                      variant="borderless"
                    >
                      <ModusWcIcon decorative name="pencil" size="xs" />
                    </ModusWcButton>
                  </span>
                </DetailField>
              </>
            ) : (
              <>
                {isFile ? (
                  <DetailField label="Version">
                    <span>
                      {version}{' '}
                      <button className="connect-explorer-link" type="button">
                        See history
                      </button>
                    </span>
                  </DetailField>
                ) : null}
                <DetailField label="Size">
                  <span>{file.size}</span>
                </DetailField>
                <DetailField label="Created">
                  <span>{auditLine(createdOn, createdBy)}</span>
                </DetailField>
                <DetailField label="Modified">
                  <span>{auditLine(file.modifiedOn, file.modifiedBy)}</span>
                </DetailField>
              </>
            )}
          </div>
        </section>

        {designSync ? (
          <section className="connect-explorer-file-section connect-explorer-description-section">
            <div className="connect-explorer-file-section-content connect-explorer-description-content">
              <ModusWcTypography
                customClass="connect-explorer-detail-label"
                hierarchy="p"
                label="Description"
                size="xs"
              >
                Description
              </ModusWcTypography>
              <ModusWcTextarea
                aria-label="Description"
                customClass="connect-explorer-description-field"
                readonly
                rows={3}
                value={designSync.description}
              />
            </div>
          </section>
        ) : null}

        <section className="connect-explorer-file-section">
          <div className="connect-explorer-file-section-heading">
            <ModusWcTypography hierarchy="h3" label="Comments" size="sm" weight="semibold">
              Comments
            </ModusWcTypography>
          </div>
          <div className="connect-explorer-comments-empty">
            <ModusWcIcon
              decorative
              customClass="connect-explorer-comments-icon"
              name="comment"
              size="lg"
            />
            <ModusWcTypography hierarchy="p" label="No comments available" size="sm" weight="bold">
              No comments available
            </ModusWcTypography>
          </div>
        </section>
      </div>

      <div slot="footer" className="connect-explorer-file-panel-footer">
        <ModusWcIcon
          decorative
          customClass="connect-explorer-footer-comment-icon"
          name="comment"
          size="sm"
        />
        <ModusWcTextarea
          aria-label="Add a comment"
          customClass="connect-explorer-comment-field"
          placeholder="Add a comment..."
          readonly
          rows={1}
          value=""
        />
      </div>
    </ModusWcUtilityPanel>
    <ConnectPublishAssignmentModal
      designVersion={panelTitle(file)}
      open={publishOpen}
      projectId={projectId}
      onOpenChange={setPublishOpen}
    />
    </>
  );
}