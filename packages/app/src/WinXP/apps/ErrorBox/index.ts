import { lazy } from 'react';
import type { AppManifest } from '../../../interfaces/app-manifest';

import icon from './assets/fxemoji--crossmark.svg?url';

const ErrorApp = lazy(() => import('./component'));;

const manifest: AppManifest = {
    id: "system.error",
    name: 'Error',
    icon,
    header: {
        icon,
        title: 'C:\\',
        buttons: ['close'],
        noFooterWindow: true,
    },
    component: ErrorApp,
    defaultSize: {
        width: 380,
        height: 0,
    },
    defaultOffset: {
        x: window.innerWidth / 2 - 190,
        y: window.innerHeight / 2 - 60,
    },
    resizable: false,
    minimized: false,
    maximized: false,
    multiInstance: true,
};

export default manifest;
