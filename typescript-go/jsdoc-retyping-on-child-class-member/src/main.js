// src/main.js
import { PureComponent } from "./lib.js";

export class C extends PureComponent {
    /** @param {Object} props */
    constructor(props) {
        super(props);

        /** @type {Object} */
        this.state = { foo: 2 };
    }

    method() { this.state.foo; }
}
