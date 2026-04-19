import path from 'path';
import fs from 'fs/promises';

export const getProjectUpdateDate = async (projectPath: string): Promise<Date> => {
    const criticalFiles = ['package-lock.json', 'node_modules', 'package.json'];
    
    for (const file of criticalFiles) {
        try {
            const stats = await fs.stat(path.join(projectPath, file));
            return stats.mtime;
        } catch {
            continue;
        }
    }

    return (await fs.stat(projectPath)).mtime;
}