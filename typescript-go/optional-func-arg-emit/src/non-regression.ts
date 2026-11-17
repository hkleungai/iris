// src/non-regression.ts
export function foo(
    bar: number | RegExp = 2,
    buzz: string,
) {}

export function bar(
    bar: number | RegExp | undefined = 2,
    buzz: string,
) {}
