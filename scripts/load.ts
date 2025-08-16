import path from 'node:path';
import fs from 'node:fs/promises';

import createDb from 'knex';
import Papa from 'papaparse';

export const loadData = async (filepath: string) => {
    const csvStr = await fs.readFile(filepath, { encoding: 'utf8' });

    interface DataRow {
        ['行政區']: string,
        ['里別']: string,
        ['分隊']: string,
        ['局編']: string,
        ['車號']: string,
        ['路線']: string,
        ['車次']: string,
        ['抵達時間']: string,
        ['離開時間']: string,
        ['地點']: string,
        ['經度']: string,
        ['緯度']: string,
    };

    const result = Papa.parse<DataRow>(csvStr, { header: true, });
    const dataSet = {
        district: new Set<string>(),
        village: new Set<string>(),
        squad: new Set<string>(),
        bureau_code: new Set<string>(),
        vehicle: new Set<string>(),
        path: new Set<string>(),
    };

    result.data.forEach(item => {
        dataSet.district.add(item['行政區']);
        dataSet.village.add(item['里別']);
        dataSet.squad.add(item['分隊']);
        dataSet.bureau_code.add(item['局編']);
        dataSet.vehicle.add(item['車號']);
        dataSet.path.add(item['路線']);
    });

    const dataMap = {
        district: new Map<string, number>(),
        village: new Map<string, number>(),
        squad: new Map<string, number>(),
        bureau_code: new Map<string, number>(),
        vehicle: new Map<string, number>(),
        path: new Map<string, number>(),
    };

    const knex = createDb({
        client: 'better-sqlite3',
        connection: {
            filename: path.resolve(__dirname, "../src/assets/data.db"),
        },
        useNullAsDefault: true,
    });

    for (const name of dataSet.district.values()) {
        if (name === '') {
            continue;
        }
        const [id] = await knex('districts').insert({ name, });
        dataMap.district.set(name, id);
    };

    for (const name of dataSet.village.values()) {
        if (name === '') {
            continue;
        }
        const [id] = await knex('villages').insert({ name, });
        dataMap.village.set(name, id);
    };

    for (const name of dataSet.squad.values()) {
        if (name === '') {
            continue;
        }
        const [id] = await knex('squads').insert({ name, });
        dataMap.squad.set(name, id);
    };

    for (const name of dataSet.bureau_code.values()) {
        if (name === '') {
            continue;
        }
        const [id] = await knex('bureau_codes').insert({ name, });
        dataMap.bureau_code.set(name, id);
    };

    for (const name of dataSet.vehicle.values()) {
        if (name === '') {
            continue;
        }
        const [id] = await knex('vehicles').insert({ name, });
        dataMap.vehicle.set(name, id);
    };

    for (const name of dataSet.path.values()) {
        if (name === '') {
            continue;
        }
        const [id] = await knex('paths').insert({ name, });
        dataMap.path.set(name, id);
    };

    for (const item of result.data) {
        if (!item['行政區'] ||
            !item['里別'] ||
            !item['分隊'] ||
            !item['局編'] ||
            !item['車號'] ||
            !item['路線'] ||
            !item['車次'] ||
            !item['抵達時間'] ||
            !item['離開時間'] ||
            !item['地點'] ||
            !item['經度'] ||
            !item['緯度']
        ) {
            continue;
        }

        try {
            await knex('sites').insert({
                district_id: dataMap.district.get(item['行政區']),
                village_id: dataMap.village.get(item['里別']),
                squad_id: dataMap.squad.get(item['分隊']),
                bureau_code_id: dataMap.bureau_code.get(item['局編']),
                vehicle_id: dataMap.vehicle.get(item['車號']),
                path_id: dataMap.path.get(item['路線']),
                trip: parseInt(item['車次'].match(/\d/)![0]),
                arrival_time: item['抵達時間'],
                departure_time: item['離開時間'],
                address: item['地點'],
                longitude: item['經度'],
                latitude: item['緯度'],
            });
        } catch (error) {
            console.log(error);
            console.log(item);
        }
    }

    knex.destroy();
};
