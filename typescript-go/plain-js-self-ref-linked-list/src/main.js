// src/main.js
export class Node {
    /**
     * @param {*} value
     * @param {Node?} [next]
     */
    constructor(value, next) {
        this.value = value;
        this.next = next;
    }

    /**
     * @param {*} value
     * @param {Node?} [next]
     */
    static create(value, next) {
        return new Node(value, next);
    }

    /**
     * @param {*} value
     * @param {() => Node?} next
     */
    static createByCallback(value, next) {
        return new Node(value, next());
    }
}

export class LinkedList {
    /**
     * @param {*} value
     */
    constructor(value) {
        this.value = value ?? null;
        this.node = null;
    }

    /**
     * @param {*} value
     */
    update(value) {
        this.node = Node.create(value, this.node);
    }

    /**
     * @param {*} value
     */
    updateByStaticCreateByCallback(value) {
        this.node = Node.createByCallback(value, () => {
            let result = new Node(null);

            if (this.node && this.node.value !== null) {
                result.value = this.node.value;
            }

            this.node = result;

            return this.node;
        });
    }
}
