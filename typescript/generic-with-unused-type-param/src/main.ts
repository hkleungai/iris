namespace case1 {
    interface I {
        <T>(arg: T): J<T>;
    }

    // Type parameter is applied / consumed inside interface
    interface J<T> {
        arg: T;
        typeGuard(): this is J<string>;
    }

    declare let s: string | number;
    declare let i: I;
    let j = i(s);

    if (j.typeGuard()) {
        j;
    //  ^?
    } else {
        j;
    //  ^?
    }
}

namespace case2 {
    interface I {
        <T>(arg: T): J<T>;
    }

    // Type parameter is unused inside interface
    interface J<T> {
        typeGuard(): this is J<string>;
    }

    declare let s: string | number;
    declare let i: I;
    let j = i(s);

    if (j.typeGuard()) {
        j;
    //  ^?
    } else {
        j;
    //  ^?
    }
}
