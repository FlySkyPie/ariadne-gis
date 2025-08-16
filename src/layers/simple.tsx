import type { FeatureCollection } from 'geojson';
import { useMemo } from 'react';
import { Layer, Source } from "react-map-gl/maplibre";

import { useSites } from "../hooks/use-sites";

export const SimpleLayer: React.FC = () => {
    const sites = useSites();

    const geojson = useMemo<FeatureCollection>(() => {
        if (!sites) {
            return { type: 'FeatureCollection', features: [] };
        }

        return {
            type: 'FeatureCollection',
            features: [
                {
                    type: 'Feature',
                    geometry: {
                        type: 'MultiPoint',
                        coordinates: sites.map(({ longitude, latitude }) => [longitude, latitude] as const)
                    },
                    properties: { title: '915 Front Street, San Francisco, California' }
                }
            ]
        };
    }, [sites]);

    return (
        <Source id="my-data" type="geojson" data={geojson}>
            {/* <Layer
                id='test'
                type='symbol'
                paint={{ "icon-color": "#ff0000" }}
            /> */}
            <Layer
                id='test'
                type='circle'
                paint={{
                    'circle-radius': 10,
                    'circle-color': '#007cbf'
                }}
            />
        </Source>
    )
};
