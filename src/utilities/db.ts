import initSqlJs from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';

import dataUrl from '../assets/data.db?url';

const SQL = await initSqlJs({
    locateFile: () => wasmUrl,
});

const databaseBuffer = await fetch(dataUrl).then(res => res.arrayBuffer());

export const db = new SQL.Database(new Uint8Array(databaseBuffer));
