import { calcDirSize } from "./calc-dir-size.util.js";
import { formatSize } from "./format-size.util.js";
import { createTable as createTableInstance } from '../plugins/table.plugin.js';

export const createTable = async (projectPaths: Array<string>) => {
    let totalSize = 0;
    const table = createTableInstance({
        head: ['PROJECT', 'MB'],
        style: { head: ['yellow'], border: ['cyan'] }
    });

    for (const projectPath of projectPaths) {
        const sizeInBytes = await calcDirSize(projectPath);
        const sizeInMB = formatSize(sizeInBytes);
        totalSize += sizeInMB;

        table.push([projectPath, sizeInMB]);
    }

    if (totalSize === 0) return '';

    return table.toString();
};
