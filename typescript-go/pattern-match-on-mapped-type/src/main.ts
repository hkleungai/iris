// src/main.ts
// Taken (and modified a bit) from @types/ramda
declare function prop<K extends PropertyKey>(prop: K): <U extends { [P in K]?: unknown }>(obj: U) => U[K];
declare function descend<T>(fn: (obj: T) => unknown): unknown;

declare let key: 'a' | 'b';
descend(prop(key));
