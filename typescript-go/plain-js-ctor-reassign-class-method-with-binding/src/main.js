export class C {
    constructor() {
        this.foo = this.foo.bind(this);
    }
    foo() {}
}
