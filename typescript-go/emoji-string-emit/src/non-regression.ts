// src/non-regression.ts
export const foo = (msg: string) => `🔈 ${msg}` as const;
export const bar = (msg: string) => [`🔈`, `🔈 ${msg}`] as const;
