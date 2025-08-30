import type { AppProps } from "./app-props";

export interface AppManifest {
    id: string;
    name: string;
    icon: string;
    header: {
        icon: string;
        title: string;
        buttons?: string[];
        noFooterWindow?: boolean;
    };
    component: React.FC<AppProps>;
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
