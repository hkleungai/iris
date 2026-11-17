// src/main.js
var C = function () {
    this.field = 3;
};

C.prototype.foo = function () {
    return 'str';
}

var instance = new C();

/** @satisfies {string} */
export var field = instance.field;

/** @satisfies {number} */
export var fooReturn = instance.foo();

// @ts-expect-error
instance['not-a-field'];
