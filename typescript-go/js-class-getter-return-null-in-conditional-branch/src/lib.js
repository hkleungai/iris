// lib.js
export default class C {
    map12 = {
        foo: { id: 'foo' },
        bar: { id: 'bar' },
    }
    constructor() {
        this.map34 = {
            foo: { id: 'foo' },
            bar: { id: 'bar' },
        }
    }

    /** @type {string | null} */
    get k1() {}
    get v1() {
        return this.k1 ? this.map12[this.k1] : null;
    }

    get v2() {
        /** @type {string | null} */
        let k2;
        return k2 ? this.map12[k2] : null;
    }

    /** @type {string | null} */
    get k3() {}
    get v3() {
        return this.k3 ? this.map34[this.k3] : null;
    }

    get v4() {
        /** @type {string | null} */
        let k4;
        return k4 ? this.map34[k4] : null;
    }
}
