
export interface ISite {
    id: number;
    district_id: number;
    village_id: number;
    squad_id: number;
    bureau_code_id: number;
    vehicle_id: number;
    path_id: number;

    trip: number;
    arrival_time: string;
    departure_time: string;
    address: string;
    longitude: number;
    latitude: number;
};
