import { select } from '@inquirer/prompts';
import fs from 'node:fs/promises';
import path from 'node:path';

import { loadData } from './load';
import { init_db } from './init_db';

// Read CSV files from the input folder
const inputDir = path.resolve(__dirname, '../input');
const files = await fs.readdir(inputDir);
const csvFiles = files.filter(file => file.endsWith('.csv'));

const choices = csvFiles.map(file => ({
    name: file,
    value: path.join(inputDir, file),
}));

if (choices.length === 0) {
    console.log('No CSV files found in the input directory.');
    process.exit(1);
}

const filepath = await select({
    message: 'Select a file to import',
    choices,
});

await init_db(path.resolve(__dirname, "../src/assets/data.db"))
await loadData(filepath);
