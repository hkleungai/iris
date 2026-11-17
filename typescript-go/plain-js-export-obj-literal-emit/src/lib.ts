export const obj = {
  array: [
    { n: 1 },
    { n: 2 },
  ],
} as const satisfies { array?: Readonly<{ n: unknown; }>[] }
