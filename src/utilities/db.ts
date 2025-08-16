import type { QueryExecResult } from 'sql.js';
import initSqlJs from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import {
    DummyDriver,
    Kysely,
    PostgresAdapter,
    PostgresIntrospector,
    PostgresQueryCompiler,
} from 'kysely'

import type { ISite } from '../models/site';
import dataUrl from '../assets/data.db?url';

const SQL = await initSqlJs({
    locateFile: () => wasmUrl,
});

const databaseBuffer = await fetch(dataUrl).then(res => res.arrayBuffer());

export const db = new SQL.Database(new Uint8Array(databaseBuffer));

export const convertToObjs = <T>({ columns, values }: QueryExecResult): T[] => {
    return values.map(row => {
        return row.reduce<Record<string, unknown>>((total, item, index) => {
            total[columns[index]] = item;
            return total;
        }, {});
    }).map(item => item as T);
};

// import { Database } from './types.ts' // this is the Database interface we defined earlier
// import SQLite from 'better-sqlite3'


interface Database {
    sites: ISite;
}

export const kysely = new Kysely<Database>({
    dialect: {
        createAdapter: () => new PostgresAdapter(),
        createDriver: () => new DummyDriver(),
        createIntrospector: (db) => new PostgresIntrospector(db),
        createQueryCompiler: () => new PostgresQueryCompiler(),
    },
})