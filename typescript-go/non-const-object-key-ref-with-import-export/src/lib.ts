const map = {
    fooKey: 'fooKey',
    barKey: 'barKey',
}

const constMap = {
    [map.fooKey]: 'fooValue',
    [map.barKey]: 'barValue',
} as const

export default { map, constMap };
