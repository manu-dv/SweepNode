import { clean } from "../commands/clean.command.js";

export const cleanProjects = async (projectPaths: Array<string>, spinner: any): Promise<number> => {
    let totalDeleted = 0;

    for (const projectPath of projectPaths) {
        spinner.text = `Cleaning: ${projectPath}`;
        totalDeleted += await clean(projectPath, spinner);
    }

    return totalDeleted;
}