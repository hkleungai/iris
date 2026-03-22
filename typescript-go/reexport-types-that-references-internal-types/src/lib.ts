// lib.ts
interface Base { }

export type ExportBase = Base;

interface Options {
  verbose?: boolean;
}

export const doSomething = (input: string, options?: Options): string => {
  return input;
};
