import InternetExplorer from './InternetExplorer/component';
import Notepad from './Notepad/component';
import Paint from './Paint/component';
import TaipeiTrash from './TaipeiTrash/component';
import iePaper from '../../assets/windowsIcons/ie-paper.png';
import notepad from '../../assets/windowsIcons/327(16x16).png';
import paint from '../../assets/windowsIcons/680(16x16).png';
import garbageTruck from '../../assets/windowsIcons/garbage-truck.png';

import error from './ErrorBox';

interface IAppSetting {
  header: {
    icon: string;
    title: string;
    buttons?: string[];
    noFooterWindow?: boolean;
  };
  component: React.FC<any>;
  defaultSize: {
    width: number;
    height: number;
  };
  defaultOffset: {
    x: number;
    y: number;
  };

  resizable: boolean;
  minimized: boolean;
  maximized: boolean;

  multiInstance: boolean;
};

export const appSettings: Record<string, IAppSetting> = {
  'Internet Explorer': {
    header: {
      icon: iePaper,
      title: 'InternetExplorer',
    },
    component: InternetExplorer,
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
  },
  Error: error,
  Notepad: {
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
  TaipeiTrash:{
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
};
