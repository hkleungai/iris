// src/main.js

/**
 * @param {number} length
 */
export function rectArea(length) {
    const width = arguments[1];

    if (typeof width === 'number') {
        return length * width;
    }

    return length * length;
}

rectArea(3);
rectArea(4, 5);
