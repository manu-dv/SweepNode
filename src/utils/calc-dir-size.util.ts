import path from 'path';
import fs from 'fs/promises';

export const calcDirSize = async (dir: string): Promise<number> => {
    try {
        const entries = await fs.readdir(dir, { withFileTypes: true });
        let size = 0;
        const allowed = ['node_modules', 'dist', '.cache', 'build', 'coverage'];

        for (const entry of entries) {
            if (!allowed.includes(entry.name)) continue;

            const fullPath = path.join(dir, entry.name);

            const files = await fs.readdir(fullPath, { recursive: true });

            for (const file of files) {
                const fullPathWithFile = path.join(fullPath, file)
                size += (await fs.stat(fullPathWithFile)).size
            }
        }

        return size;
    } catch (err) {
        throw err;
    }
}