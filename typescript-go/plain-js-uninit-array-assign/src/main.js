// src/main.js
export class C {
    method_1() {
        this.foo = [3];

        this.bar = [];
        this.bar.push('buzz')
    }

    method_2() {
        this.foo = [this.foo[0] * 2];
    }
}
