import { lazy } from 'react';
import type { AppManifest } from '../../../interfaces/app-manifest';

import iePaper from '../../../assets/windowsIcons/ie-paper.png';

const InternetExplorerApp = lazy(() => import('./component'));;

const manifest: AppManifest = {
  id: "ShizukuIchi.winXP.IE",
  name: 'Internet Explorer',
  icon: iePaper,
  header: {
    icon: iePaper,
    title: 'InternetExplorer',
  },
  component: InternetExplorerApp,
  defaultSize: {
    width: 700,
    height: 500,
  },
  defaultOffset: {
    x: 140,
    y: 30,
  },
  resizable: true,
  minimized: false,
  maximized: window.innerWidth < 800,
  multiInstance: true,
};

export default manifest;
