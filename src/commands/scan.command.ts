import path from 'path';
import fs from 'fs/promises';
import { calcProjectDays } from '../utils/calc-project-days.util.js';
import { getProjectUpdateDate } from '../utils/get-project-update-date.util.js';

const projects: Array<string> = [];

export const scan = async (dir: string, spinner: any, days?: number) => {
    try {
        const entries = await fs.readdir(dir, { withFileTypes: true });

        let hasNodeModules = false;
        let hasPackageJSON = false;

        for (const entry of entries) {
            if (entry.name === 'node_modules') hasNodeModules = true;
            if (entry.name === 'package.json') hasPackageJSON = true;

            if (hasNodeModules && hasPackageJSON) break;
        }

        if (hasNodeModules && hasPackageJSON) {
            if (!days) {
                projects.push(dir);
                spinner.text = `${projects.length} project(s) found...`;
                return projects;
            }

            const lastUpdateDate = await getProjectUpdateDate(dir);

            const diffDays = calcProjectDays(lastUpdateDate);

            if (diffDays >= days) {
                projects.push(dir);
                spinner.text = `${projects.length} project(s) found...`;
                return projects;
            }
        }

        for (const entry of entries) {
            if (entry.isDirectory()) {
                if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'build' || entry.name === 'coverage') continue;
                const fullPath = path.join(dir, entry.name);
                await scan(fullPath, spinner, days);
            }
        }

        return projects;
    } catch (err) {
        throw err;
    }
}