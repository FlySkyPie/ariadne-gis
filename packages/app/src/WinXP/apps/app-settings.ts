import type { AppManifest } from '../../interfaces/app-manifest';

import garbageTruck from '../../assets/windowsIcons/garbage-truck.png';

import error from './ErrorBox';
import ie from './InternetExplorer';
import notepad from './Notepad';
import paint from './Paint';
import TaipeiTrash from './TaipeiTrash/component';
import myComputer from './MyComputer';

export const appSettings: Record<string, AppManifest> = {
  'Internet Explorer': ie,
  Error: error,
  Notepad: notepad,
  Paint: paint,
  TaipeiTrash: {
    id: "FlyPie.TaipeiTrash",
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
  },
  'My Computer': myComputer,
};
