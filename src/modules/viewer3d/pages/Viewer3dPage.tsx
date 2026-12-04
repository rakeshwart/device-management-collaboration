import { useEffect } from 'react';

import { usePageTitle } from '../../../hooks/usePageTitle';
import { VIEWER3D_CONNECT_BRAND_KEY } from '../../../navigation/productNavigation';
import { Viewer3dAppHeader } from '../components/Viewer3dAppHeader';
import { Viewer3dLeftToolbar } from '../components/Viewer3dLeftToolbar';
import { Viewer3dProjectPanel } from '../components/Viewer3dProjectPanel';
import { Viewer3dViewport } from '../components/Viewer3dViewport';

export function Viewer3dPage() {
  usePageTitle('3D Viewer');

  useEffect(() => {
    sessionStorage.setItem(VIEWER3D_CONNECT_BRAND_KEY, '1');
  }, []);

  return (
    <div className="viewer3d-shell" data-figma-node="188:11829">
      <Viewer3dAppHeader />
      <div className="viewer3d-workspace">
        <Viewer3dLeftToolbar />
        <Viewer3dProjectPanel />
        <Viewer3dViewport />
      </div>
    </div>
  );
}