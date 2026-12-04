export type ProductThemeName = 'connect' | 'modus-modern';

const CONNECT_SEGMENT = /(?:^|\/)connect(?:\/|$)/;
const SITE_MANAGEMENT_SEGMENT = /(?:^|\/)worksmanager\/projects(?:\/|$)/;
const VIEWER_3D_SEGMENT = /(?:^|\/)3d-viewer(?:\/|$)/;

export function productThemeForPath(pathname: string): ProductThemeName {
  const path = pathname.replace(/\/+$/, '') || '/';
  return CONNECT_SEGMENT.test(path) ||
    SITE_MANAGEMENT_SEGMENT.test(path) ||
    VIEWER_3D_SEGMENT.test(path)
    ? 'connect'
    : 'modus-modern';
}
