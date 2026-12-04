import siteManagementEmblem from '../../assets/images/site-management-emblem.svg';
import siteManagementTrimbleWordmark from '../../assets/images/site-management-trimble-wordmark.svg';

export type ConnectProductBrandLine = 'site-management' | '3d-viewer';

const PRODUCT_LINE_LABEL: Record<ConnectProductBrandLine, string> = {
  'site-management': 'Site Management',
  '3d-viewer': '3D Viewer',
};

type ConnectProductBrandLogoProps = {
  productLine: ConnectProductBrandLine;
};

/** Connect product navbar lockup — Figma Device Management node 236:1787 */
export function ConnectProductBrandLogo({ productLine }: ConnectProductBrandLogoProps) {
  const productLabel = PRODUCT_LINE_LABEL[productLine];

  return (
    <span
      className="connect-site-management-lockup"
      data-figma-node="236:1787"
      data-product-line={productLine}
    >
      <img
        alt=""
        className="connect-site-management-emblem-img"
        height={32}
        src={siteManagementEmblem}
        width={32}
      />
      <span className="connect-site-management-name">
        <img
          alt=""
          className="connect-site-management-wordmark-img"
          height={8}
          src={siteManagementTrimbleWordmark}
          width={37}
        />
        <span className="connect-site-management-label">
          <span className="connect-site-management-label-connect">Connect</span>
          <span className="connect-site-management-label-product">{productLabel}</span>
        </span>
      </span>
    </span>
  );
}

/** @deprecated Use ConnectProductBrandLogo with productLine="site-management" */
export function SiteManagementBrandLogo() {
  return <ConnectProductBrandLogo productLine="site-management" />;
}

export function Viewer3dBrandLogo() {
  return <ConnectProductBrandLogo productLine="3d-viewer" />;
}