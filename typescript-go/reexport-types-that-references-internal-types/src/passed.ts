// main.ts
import type { ExportBase } from './lib.js'

interface Clonable<T> {
    clone(): Clonable<T>
}

class Internal_Class {
    with_key_ExportBase_param(param: { key: ExportBase }) {
        if (Math.random() > 0.5) {
            param;
        } else {
            return param;
        }
    };

    with_clonable_key_ExportBase_param(param: Clonable<{ key: ExportBase }>) {
        if (Math.random() > 0.5) {
            param.clone();
        } else {
            return param.clone();
        }
    };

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

export default class Exported_Class {
    with_key_ExportBase_param(param: { key: ExportBase }) {
        if (Math.random() > 0.5) {
            param;
        } else {
            return param;
        }
    };

    with_clonable_key_ExportBase_param(param: Clonable<{ key: ExportBase }>) {
        if (Math.random() > 0.5) {
            param.clone();
        } else {
            return param.clone();
        }
    };
}

import { doSomething } from "./lib.js";

// Using Parameters<typeof fn>[1] to extract the options type
// Options is NOT exported from lib.ts
export const wrapper = (
  input: string,
  options?: Parameters<typeof doSomething>[1],
) => doSomething(input, options);

import type {CSSProperties} from "react";

export const foo = (props: CSSProperties): CSSProperties["cursor"] => props.cursor;

export function bar(props: CSSProperties): CSSProperties["cursor"] {
  return props.cursor;
}
