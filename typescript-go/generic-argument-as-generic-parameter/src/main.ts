// src/main.ts
declare let p1: Pick<<T>() => T, never>;
declare let p2: Omit<<T>() => T, never>;
declare let p3: Pick<unknown, never>;

p1.foo;
p2.bar;
p3.buzz;
