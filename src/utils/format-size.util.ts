export const formatSize = (size: number): number => {
    for (let i = 0; i < 2; i++) {
        size /= 1024;
    }
    return Number(size.toFixed(1));
}