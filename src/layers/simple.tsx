import type { FeatureCollection } from 'geojson';
import { useMemo } from 'react';
import { Layer, Source } from "react-map-gl/maplibre";

import { useSitesQuery } from '../queries/sites';

export const SimpleLayer: React.FC = () => {
    const { data, } = useSitesQuery();

    const geojson = useMemo<FeatureCollection>(() => {
        if (!data) {
            return { type: 'FeatureCollection', features: [] };
        }

        return {
            type: 'FeatureCollection',
            features: [
                {
                    type: 'Feature',
                    geometry: {
                        type: 'MultiPoint',
                        coordinates: data.map(({ longitude, latitude }) => [longitude, latitude] as const)
                    },
                    properties: { title: '915 Front Street, San Francisco, California' }
                }
            ]
        };
    }, [data]);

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
