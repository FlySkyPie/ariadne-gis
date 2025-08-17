import type { FeatureCollection, Feature } from 'geojson';
import type { MapGeoJSONFeature, MapMouseEvent } from "react-map-gl/maplibre";
import { useEffect, useMemo } from 'react';
import { Layer, Source, useMap } from "react-map-gl/maplibre";

import { useSitesQuery } from '../queries/sites';
import { Layers } from '../constants/layers';

type MapEnterEvent = MapMouseEvent & { features?: MapGeoJSONFeature[]; } & object;

export const SiteOverviewLayer: React.FC = () => {
    const { data, } = useSitesQuery();
    const { current } = useMap();

    useEffect(() => {
        if (!current) {
            return;
        }

        const handler = (event: MapEnterEvent) => {
            console.log(event.features);
        };


        current.on('mouseenter', `${Layers.SiteOverview}-interactive`, handler);
        return () => {
            current.off('mouseenter', `${Layers.SiteOverview}-interactive`, handler);
        };
    }, [current]);

    const geojson = useMemo<FeatureCollection>(() => {
        if (!data) {
            return { type: 'FeatureCollection', features: [] };
        }

        return {
            type: 'FeatureCollection',
            features: data.map<Feature>(({ longitude, latitude, ...rest }) => {
                return {
                    type: 'Feature',
                    geometry: {
                        type: 'Point',
                        coordinates: [longitude, latitude],
                    },
                    properties: rest,
                }
            }),
        };
    }, [data]);

    return (
        <Source id={`${Layers.SiteOverview}-source`} type="geojson" data={geojson}>
            <Layer
                id={`${Layers.SiteOverview}-visual`}
                type='circle'
                paint={{
                    'circle-radius': 10,
                    'circle-color': '#007cbf'
                }}
            />
            <Layer
                id={`${Layers.SiteOverview}-interactive`}
                type='circle'
                paint={{
                    'circle-radius': 10,
                    'circle-color': '#ff00ff',
                    'circle-opacity': 0,
                }}
            />
        </Source>
    )
};
