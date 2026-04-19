import { loader } from "../plugins/loader.plugin.js";

export const initLoader = (message: string) => {
    const spinner = loader();
    return spinner(message).start();
}