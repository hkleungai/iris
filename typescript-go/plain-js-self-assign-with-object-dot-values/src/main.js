// src/main.js
export class C {
    method() {
        const obj = {};
        obj.foo = 'foo';
        obj.bar = 'bar';
        obj.buzz = Object.values(obj);
    }
}
