// src/main.ts
export const foo = {
    a: 3,
    b: 4,
};
export const bar = {
    [foo.a]: 5,
    [foo.b]: 6,
} as const;
export const buzz = {
    [foo.a]: 7,
    [foo.b]: 8,
};
