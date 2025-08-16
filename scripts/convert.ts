import { select } from '@inquirer/prompts';

import { loadData } from './load';

/**
 * @todo Read files of `input/*.csv` in the folder.
 */
const choices = [{
    name: 'foo.csv',
    value: '/some/where/foo.csv',
},];

const filepath = await select({
    message: 'Select a file to import',
    choices,
});

await loadData(filepath);
