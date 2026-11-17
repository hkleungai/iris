// src/main.ts
declare namespace fake {
    interface Mock {}
    interface Static {
        create(): Mock;
    }
}

declare const fake: fake.Static;

declare class Foo {
    constructor(params: { bar: Buzz });
}

interface Buzz {
    m0: () => void;
    m1: () => void;
    m2: () => void;
    m3: () => void;
    m4: () => void;
    m5: () => void;
    m6: () => void;
}

const bar = { m0: fake.create() };

new Foo({ bar });
