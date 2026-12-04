import type { LogoName } from '@trimble-oss/moduswebcomponents';
import { ModusWcLogo } from '@trimble-oss/moduswebcomponents-react';

import viewer3dGlobe from '../../assets/custom-icons/viewer3d-globe.svg';
import type { ProductId } from '../../products';

export const PRODUCT_EMBLEM: Record<ProductId, LogoName> = {
  '3d-viewer': 'trimble',
  'admin-portal': 'trimble',
  connect: 'connect',
  'device-management': 'trimble',
  worksmanager: 'worksmanager',
};

type AppProductEmblemProps = {
  productId: ProductId;
};

/** App launcher tile icon — 24×24, aligned with `modus-wc-logo` emblem slots. */
export function AppProductEmblem({ productId }: AppProductEmblemProps) {
  if (productId === '3d-viewer') {
    return (
      <img
        alt=""
        className="app-product-emblem"
        height={24}
        src={viewer3dGlobe}
        width={24}
      />
    );
  }

  return <ModusWcLogo alt="" emblem name={PRODUCT_EMBLEM[productId]} />;
}