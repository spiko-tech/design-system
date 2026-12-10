const DECEMBER = 11;

export const isChristmasSeason = (now = new Date()) => now.getMonth() === DECEMBER;
