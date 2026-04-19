import path from 'path';
import fs from 'fs/promises';

export const clean = async (dir: string, spinner: any): Promise<number> => {
    try {
        const entries = await fs.readdir(dir, { withFileTypes: true });
        const allowed = ['node_modules', 'dist', '.cache', 'build', 'coverage'];
        let deletedCount = 0;

        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name);

            if (entry.isDirectory() && allowed.includes(entry.name)) {
                await fs.rm(fullPath, { recursive: true, force: true });
                deletedCount += 1;
                spinner.text = `Cleaning folder(s)... ${deletedCount}`;
                continue;
            }

            if (entry.isDirectory() && !entry.name.startsWith('.')) {
                deletedCount += await clean(fullPath, spinner);
            }
        }

        return deletedCount;
    } catch (err) {
        throw err;
    }
}