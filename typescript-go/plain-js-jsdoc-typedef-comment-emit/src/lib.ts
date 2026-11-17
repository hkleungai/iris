export type Bar = {
    bool: boolean;
};
export type Foo = {
    bool: boolean;
};
/**
 * @typedef {Object} Foo
 * @property {boolean} bool Whether `.bool` is true or not
 */
export declare class C {
    /** @returns {Foo} */
    getFoo(): Foo;
    /**
     * @typedef {Object} Bar
     * @property {boolean} bool Whether `.bool` is true or not
     */
    /** @returns {Bar} */
    getBar(): Bar;
}
//# sourceMappingURL=main.d.ts.map
