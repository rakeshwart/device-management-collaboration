import type { NavigateFunction } from 'react-router-dom';

import type { ProductId } from '../products';

export const VIEWER3D_CONNECT_BRAND_KEY = 'viewer3d-connect-brand';

export function navigateToProduct(
  navigate: NavigateFunction,
  productId: ProductId,
  homePath: string,
): void {
  if (productId === '3d-viewer') {
    sessionStorage.setItem(VIEWER3D_CONNECT_BRAND_KEY, '1');
  } else {
    sessionStorage.removeItem(VIEWER3D_CONNECT_BRAND_KEY);
  }
  navigate(homePath);
}
