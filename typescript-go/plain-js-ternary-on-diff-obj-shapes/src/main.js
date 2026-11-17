// src/main.js
export class C {
    constructor() {
        const error = { message: 'props.message' };
        const shouldEmitError = Math.random() < 0.5;

        this.state = {
            ctx: shouldEmitError ? { ...error, name: 'A' } : { name: 'B' },
        }
    }

    method() {
        const { ctx: { message, name } } = this.state;
    }
}
