export const calcProjectDays = (mtime: Date) => {
    const today = new Date();
    const diffMs = Math.abs(mtime.getTime() - today.getTime());
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    return diffDays;
}