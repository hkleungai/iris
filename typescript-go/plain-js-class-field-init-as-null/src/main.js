// src/main.js
export class C {
    constructor() {
        this.timeout = undefined;
    }

    method() {
        this.timeout = setInterval(() => {
            if (Math.random() < 0.5) {
                clearInterval(this.timeout);
            }
        }, 100);
    }
}
