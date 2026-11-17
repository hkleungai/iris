/** @type {unknown} */
let foo;
const { bar = {} } = foo ?? {};
const { buzz = {} } = {};
