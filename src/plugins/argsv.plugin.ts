import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

export const yarg = yargs(hideBin(process.argv))
    .option('s', {
        alias: 'scan',
        type: 'string',
        description: 'Scan the projects in the current directory or the one specified by the user.'
    })
    .option('d', {
        alias: 'days',
        type: 'number',
        description: 'Number of days the project has been unchanged.'
    })
    .parseSync()