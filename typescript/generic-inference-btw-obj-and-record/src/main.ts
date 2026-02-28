declare function forEach<T extends string | number | symbol>(
    data: { [a in T]: unknown },
    cb: (x: T) => unknown
): void;

declare let record: Record<string, unknown>;
forEach(record, key => {})
//              ^?

declare let obj: { [a: string]: unknown };
forEach(obj,    key => {})
//              ^?
