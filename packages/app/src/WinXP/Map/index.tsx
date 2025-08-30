import { useResizeDetector } from 'react-resize-detector';
import Map from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

import { GISRenderer } from '@ariadne/sdk';

import styles from './styles.module.scss';

export const MapCanvas: React.FC = () => {
    const { width, height, ref } = useResizeDetector<HTMLDivElement>();


    return (
        <div className={styles.container}>
            <div
                ref={ref}
                className={styles.root}>
                <Map
                    initialViewState={{
                        longitude: 121.537,
                        latitude: 25.05044,
                        zoom: 14
                    }}
                    style={{ width, height }}
                    mapStyle="https://pnorman.github.io/tilekiln-shortbread-demo/colorful.json"
                    interactive
                >
                    <GISRenderer />
                </Map>
            </div>
        </div>
    )
};