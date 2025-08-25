import path from 'node:path';

import { init_db } from './init_db';

await init_db(path.resolve(__dirname, "../src/assets/data.db"));
// console.log(s)
