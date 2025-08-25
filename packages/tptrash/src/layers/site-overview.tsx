import type { FeatureCollection, Feature } from 'geojson';
import type { MapGeoJSONFeature, MapMouseEvent } from "react-map-gl/maplibre";
import { useEffect, useMemo, useState } from 'react';
import { Layer, Marker, Source, useMap } from "react-map-gl/maplibre";
import { Card, DataList, Stack } from "@chakra-ui/react"

import type { ISite } from '../models/site';
import { useSitesQuery } from '../queries/sites';
import { Layers } from '../constants/layers';

type MapEnterEvent = MapMouseEvent & { features?: MapGeoJSONFeature[]; } & object;

const InteractiveLayerId = `${Layers.SiteOverview}-interactive`;

export const SiteOverviewLayer: React.FC = () => {
    const { data, } = useSitesQuery();
    const { current } = useMap();
    const [point, setPoint] = useState<MapEnterEvent>();

    useEffect(() => {
        if (!current) {
            return;
        }

        const handleEnter = (event: MapEnterEvent) => {
            console.log(event);
            setPoint(event);
        };

        const handleLeave = () => {
            setPoint(undefined);
        };

        current.on('mouseenter', InteractiveLayerId, handleEnter);
        current.on('mouseleave', InteractiveLayerId, handleLeave);
        return () => {
            current.off('mouseenter', InteractiveLayerId, handleEnter);
            current.off('mouseleave', InteractiveLayerId, handleLeave);
        };
    }, [current]);

    const geojson = useMemo<FeatureCollection>(() => {
        if (!data) {
            return { type: 'FeatureCollection', features: [] };
        }

        return {
            type: 'FeatureCollection',
            features: data.map<Feature>((item) => {
                const { longitude, latitude } = item;
                return {
                    type: 'Feature',
                    geometry: {
                        type: 'Point',
                        coordinates: [longitude, latitude],
                    },
                    properties: item,
                }
            }),
        };
    }, [data]);

    const popperView = useMemo(() => {
        if (!point) {
            return null;
        }
        const { lngLat, features } = point;
        if (!features) {
            return null;
        }
        const feature = features[0];
        const item = feature.properties as ISite;

        return (
            <Marker
                longitude={lngLat.lng}
                latitude={lngLat.lat}
                anchor="bottom"
            >
                <div>
                    <Card.Root maxW="sm">
                        <Card.Header p={1}>
                            <Card.Title>清運點</Card.Title>
                            <Card.Description>
                                {item.address}
                            </Card.Description>
                        </Card.Header>
                        <Card.Body p={1}>
                            <DataList.Root gap={1} orientation="horizontal">
                                <DataList.Item>
                                    <DataList.ItemLabel>抵達時間</DataList.ItemLabel>
                                    <DataList.ItemValue>{item.arrival_time}</DataList.ItemValue>
                                </DataList.Item>
                                <DataList.Item>
                                    <DataList.ItemLabel>離開時間</DataList.ItemLabel>
                                    <DataList.ItemValue>{item.departure_time}</DataList.ItemValue>
                                </DataList.Item>
                            </DataList.Root>
                        </Card.Body>
                    </Card.Root>
                </div>
            </Marker>
        );
    }, [point]);

    return (
        <>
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
                    id={InteractiveLayerId}
                    type='circle'
                    paint={{
                        'circle-radius': 10,
                        'circle-color': '#ff00ff',
                        'circle-opacity': 0,
                    }}
                />
            </Source>
            {popperView}
        </>
    )
};
