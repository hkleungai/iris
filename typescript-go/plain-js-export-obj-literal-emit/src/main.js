// src/main.js

/** @satisfies {{ foo: number, bar?: Readonly<{ id: unknown; }>[], buzz: boolean }} */
export const map_const = /** @type {const} */ ({
    foo: 3,
    bar: [
        { id: 'bar_1' },
        { id: 'bar_2' },
    ],
    buzz: false
});

export const map = {
    foo: 3,
    bar: [
        { id: 'bar_1' },
        { id: 'bar_2' },
    ],
    buzz: false
};
