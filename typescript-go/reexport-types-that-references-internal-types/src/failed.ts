// main.ts
import type { ExportBase } from './lib.js'

interface Clonable<T> {
    clone(): Clonable<T>
}

export default class Exported_Class {
    with_ExportBase_param(param: ExportBase) {
        if (Math.random() > 0.5) {
            param;
        } else {
            return param;
        }
    };

    with_clonable_ExportBase_param(param: Clonable<ExportBase>) {
        if (Math.random() > 0.5) {
            param.clone();
        } else {
            return param.clone();
        }
    };
}
