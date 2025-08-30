import type { AppManifest } from '../../interfaces/app-manifest';

import error from './ErrorBox';
import ie from './InternetExplorer';
import notepad from './Notepad';
import paint from './Paint';
import taipeiTrash from './TaipeiTrash';
import myComputer from './MyComputer';

export const appSettings: Record<string, AppManifest> = {
  'Internet Explorer': ie,
  Error: error,
  Notepad: notepad,
  Paint: paint,
  TaipeiTrash: taipeiTrash,
  'My Computer': myComputer,
};
