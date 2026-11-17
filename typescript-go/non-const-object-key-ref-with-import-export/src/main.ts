import lib from "./lib.js";

const { map, constMap } = lib;

export class C {
    f(arg: keyof typeof map) {}
    g(arg: keyof typeof constMap) {}
}
