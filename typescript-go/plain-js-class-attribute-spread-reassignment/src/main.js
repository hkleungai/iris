// src/main.js
export class C {
    constructor() {
        this.stuffs = {}
    }

    /**
     * @param {Object} stuffs
     */
    addStuffs(stuffs) {
        this.stuffs = { ...stuffs, ...this.stuffs }
    }
}
