// src/main.js
export let foo = [{
    list: [
        { x: 0, y: 0 }
    ],
    missing: null,
}];

export let bar = [{
    list: [
        { x: 3, y: 4 },
        { x: 5, y: 12 },
    ],
}];

foo = bar;

foo = [{
    list: [
        { x: 3, y: 4 },
        { x: 5, y: 12 },
    ],
}];
