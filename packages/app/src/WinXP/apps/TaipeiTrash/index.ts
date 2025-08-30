import { lazy } from 'react';

import type { AppManifest } from '../../../interfaces/app-manifest';

import garbageTruck from './assets/garbage-truck.png';

const TaipeiTrash = lazy(() => import('./component'));;

const manifest: AppManifest = {
  id: "FlyPie.TaipeiTrash",
  name: 'TaipeiTrash',
  icon: garbageTruck,
  header: {
    icon: garbageTruck,
    title: 'Taipei Trash',
  },
  component: TaipeiTrash,
  defaultSize: {
    width: 300,
    height: 300,
  },
  defaultOffset: {
    x: 280,
    y: 70,
  },
  resizable: true,
  minimized: false,
  maximized: window.innerWidth < 800,
  multiInstance: false,
};

export default manifest;
