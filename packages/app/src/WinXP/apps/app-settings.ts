import type { AppManifest } from '@ariadne/sdk';
import taipeiTrash from '@ariadne/tptrash';

import abount from './About';
import error from './ErrorBox';
import ie from './InternetExplorer';
import notepad from './Notepad';
import paint from './Paint';
import myComputer from './MyComputer';

export const appSettings: Record<string, AppManifest> = {
  abount,
  'Internet Explorer': ie,
  Error: error,
  Notepad: notepad,
  Paint: paint,
  TaipeiTrash: taipeiTrash,
  'My Computer': myComputer,
};
