import { lazy } from 'react';
import type { AppManifest } from '../../../interfaces/app-manifest';

import paint from '../../../assets/windowsIcons/680(16x16).png';

const Paint = lazy(() => import('./component'));;

const manifest: AppManifest = {
  id: "ShizukuIchi.winXP.Paint",
  name: 'Paint',
  icon: paint,
  header: {
    icon: paint,
    title: 'Untitled - Paint',
  },
  component: Paint,
  defaultSize: {
    width: 660,
    height: 500,
  },
  defaultOffset: {
    x: 280,
    y: 70,
  },
  resizable: true,
  minimized: false,
  maximized: window.innerWidth < 800,
  multiInstance: true,
};

export default manifest;
