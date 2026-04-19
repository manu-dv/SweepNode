import { checkbox, confirm, select } from '@inquirer/prompts';
import { yarg } from "../plugins/argsv.plugin.js";
import { scan } from '../commands/scan.command.js';
import { createTable } from '../utils/create-table.util.js';
import { initLoader } from '../utils/init-loader.util.js';
import { cleanProjects } from '../utils/clean-project.util.js';

const argvDir = yarg.s;
const argvDays = yarg.d;

const usageMessage = `Usage:
  npm start -- --scan <path> [--days <number>]

Required arguments:
  -s, --scan   Path to the directory to scan

Optional arguments:
  -d, --days   Minimum number of days without changes
`;

(async () => {
    await main();
})();

async function main() {
    let projects: Array<string> = [];

    if (process.argv.length <= 2) {
        console.log(usageMessage);
        return;
    }

    if (!argvDir) {
        console.log('Missing required argument: -s / --scan\n');
        console.log(usageMessage);
        return;
    }

    let spinner = initLoader('Scanning dir...');

    try {
        projects = await scan(argvDir!, spinner, argvDays);
        spinner.succeed(`Scan complete: ${projects.length} project(s) found`);
        if (projects.length === 0) return;
    } catch (err) {
        spinner.fail('Error during scanning');
        return;
    }

    try {
        spinner = initLoader('Calculating storage space...');
        const tableOutput = await createTable(projects);
        spinner.succeed('Calculation complete');
        console.log(tableOutput);
    } catch (err) {
        spinner.fail('Error during calculating');
        return;
    }

    const action = await select({
        message: 'What would you like to do?',
        choices: [
            { name: 'Delete ALL', value: 'all' },
            { name: 'Select projects', value: 'select' },
            { name: 'Exit', value: 'exit' },
        ],
    });

    if (action === 'exit') return;

    let targets = [];
    if (action === 'all') {
        targets = projects;
    } else {
        targets = await checkbox({
            message: 'Select the projects to clean\n',
            choices: projects.map(p => ({ name: p, value: p })),
        });
    }

    if (targets.length === 0) return console.log('Nothing was selected.');

    const proceed = await confirm({
        message: `Are you sure you want to delete the folders in ${targets.length} projects?`,
        default: false,
    });


    if (proceed) {
        try {
            spinner = initLoader('Cleaning folder(s)...');
            const deletedCount = await cleanProjects(targets, spinner);
            spinner.succeed(`Cleaning complete: ${deletedCount} folder(s)`);
        } catch (err) {
            spinner.fail('Error during cleaning');
            return;
        }
    } else {
        console.log('Closing the program, no data was deleted.')
    }
}
