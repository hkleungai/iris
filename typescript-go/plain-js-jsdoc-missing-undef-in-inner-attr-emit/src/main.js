// src/main.js

/**
 * @param {Object} outer
 * @param {string} [outer.inner]
 */
export function foo(outer) {}

/**
 * @typedef {Object} Outer
 * @property {string} [Outer.inner]
 */

/**
 * @param {Outer} buzz
 */
export function bar(buzz) {};
bar({ inner: undefined });
