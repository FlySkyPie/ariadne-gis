import { lazy } from 'react';

import type { AppManifest } from '@ariadne/sdk';

import garbageTruck from './assets/icon.png';

const TaipeiTrash = lazy(() => import('./component'));;

const manifest: AppManifest = {
  id: "FlyPie.TaipeiTrash",
  name: '台北市垃圾車',
  icon: garbageTruck,
  header: {
    icon: garbageTruck,
    title: '台北市垃圾車',
  },
  component: TaipeiTrash,
  defaultSize: {
    width: 300,
    height: 300,
  },
  defaultOffset: {
    x: window.innerWidth - 300,
    y: 0,
  },
  resizable: true,
  minimized: false,
  maximized: window.innerWidth < 800,
  multiInstance: false,
};

export default manifest;
