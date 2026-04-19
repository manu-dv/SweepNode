import Table from 'cli-table3';
import type { TableConstructorOptions } from 'cli-table3';

export const createTable = (options?: TableConstructorOptions) => {
    return new Table(options);
};