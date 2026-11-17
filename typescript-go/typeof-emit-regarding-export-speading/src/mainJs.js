/**
 * @param {string} arg1
 * @param {number} arg2
 * @param {boolean} arg3
 */
function foo(arg1, arg2, arg3) {}

const funcMap = {
    foo,

    /**
     * @param {string} arg1
     * @param {number} arg2
     * @param {boolean} arg3
     */
    bar(arg1, arg2, arg3) {},
};

export default funcMap;

export const { bar } = funcMap;
