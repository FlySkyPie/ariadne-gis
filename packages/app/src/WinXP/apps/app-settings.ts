import type { AppManifest } from '../../interfaces/app-manifest';
import notepad from '../../assets/windowsIcons/327(16x16).png';
import paint from '../../assets/windowsIcons/680(16x16).png';
import garbageTruck from '../../assets/windowsIcons/garbage-truck.png';

import error from './ErrorBox';
import ie from './InternetExplorer';
import Notepad from './Notepad/component';
import Paint from './Paint/component';
import TaipeiTrash from './TaipeiTrash/component';
import myComputer from './MyComputer';

export const appSettings: Record<string, AppManifest> = {
  'Internet Explorer': ie,
  Error: error,
  Notepad: {
    id: "ShizukuIchi.winXP.Notepad",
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
  },
  Paint: {
    id: "ShizukuIchi.winXP.Paint",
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
  },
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
