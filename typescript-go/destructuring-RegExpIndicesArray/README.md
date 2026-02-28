# Destructuring `RegExpIndicesArray`

## Issue

https://github.com/microsoft/typescript-go/issues/2767

## Status

Remains Open. _Well... the original question is sort of resolved though._

Note that the type inference behaviour is different between `v5.9` & `v6/7`. Turns out the initial inconsistent behaviour observed in ts playground is due to `v6` changes had not been completed sync into playground source code. See https://github.com/microsoft/TypeScript-Website/pull/3502.

A question regarding error diagnostic remains open. See https://github.com/microsoft/typescript-go/issues/2767#issuecomment-3900198768.
> ... Strada (`v6`) showed the top-level type, Corsa (`v7`) chooses an inner type. Neither give an error like a regular assignability error (like z's on [Playground Link](https://www.typescriptlang.org/play/?target=99&ts=6.0.0-dev.20260213#code/PTAEGcCcGNgWwIYEsB2A6ALuAUNgJgKbQA2CkBoxBGoqeS0B4AXKAEoEDmAogB4AOASRT1G4AIKRICAJ4BubFRoBtZbwA0oGQF1toALy0RDJgsXVQAL1YIUM5XsN0T4ZQAZtQA))
