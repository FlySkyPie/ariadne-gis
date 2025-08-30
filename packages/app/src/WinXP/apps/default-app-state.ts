import type { AppManifest } from '../../interfaces/app-manifest';

import { appSettings } from './app-settings';

const gen = () => {
    let id = -1;
    return (): number => {
        id += 1;
        return id;
    };
};
const genId = gen();
const genIndex = gen();

export interface IAppState extends Omit<AppManifest, 'id'> {
    id: number;
    zIndex: number;

    [key: string]: unknown;
}

export const defaultAppState: IAppState[] = [
    Object.assign({ ...appSettings['Internet Explorer'] }, {
        id: genId(),
        zIndex: genIndex(),
        defaultOffset: {
            x: 130,
            y: 20,
        },
    }),
    Object.assign({ ...appSettings['My Computer'] }, {
        id: genId(),
        zIndex: genIndex(),
        defaultOffset: {
            x: 250,
            y: 40,
        },
    }),
];