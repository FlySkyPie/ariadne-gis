import { lazy } from 'react';
import type { AppManifest } from '../../../interfaces/app-manifest';

import notepad from '../../../assets/windowsIcons/327(16x16).png';

const Notepad = lazy(() => import('./component'));;

const manifest: AppManifest = {
  id: "ShizukuIchi.winXP.Notepad",
  name: 'Notepad',
  icon: notepad,
  header: {
    icon: notepad,
    title: 'Untitled - Notepad',
  },
  component: Notepad,
  defaultSize: {
    width: 660,
    height: 500,
  },
  defaultOffset: {
    x: 270,
    y: 60,
  },
  resizable: true,
  minimized: false,
  maximized: window.innerWidth < 800,
  multiInstance: true,
};

export default manifest;
