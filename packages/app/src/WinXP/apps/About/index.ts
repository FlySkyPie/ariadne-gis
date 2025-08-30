import { lazy } from 'react';

import type { AppManifest } from '@ariadne/sdk';

import icon from './ix--about-filled.svg?url';

const Notepad = lazy(() => import('./component'));;

const manifest: AppManifest = {
  id: "system.About",
  name: 'About',
  icon: icon,
  header: {
    icon: icon,
    title: '關於 Ariadne',
  },
  component: Notepad,
  defaultSize: {
    width: 600,
    height: 480,
  },
  defaultOffset: {
    x: (window.innerWidth - 600) / 2,
    y: (window.innerHeight - 480) / 2,
  },
  resizable: true,
  minimized: false,
  maximized: window.innerWidth < 800,
  multiInstance: false,
};

export default manifest;
