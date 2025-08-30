import { lazy } from 'react';
import type { AppManifest } from '../../../interfaces/app-manifest';

import computer from '../../../assets/windowsIcons/676(16x16).png';

const MyComputer = lazy(() => import('./component'));;

const manifest: AppManifest = {
  id: "ShizukuIchi.winXP.MyComputer",
  name: 'My Computer',
  icon: computer,
  header: {
    icon: computer,
    title: 'My Computer',
  },
  component: MyComputer,
  defaultSize: {
    width: 660,
    height: 500,
  },
  defaultOffset: {
    x: 260,
    y: 50,
  },
  resizable: true,
  minimized: false,
  maximized: window.innerWidth < 800,
  multiInstance: false,
};

export default manifest;
