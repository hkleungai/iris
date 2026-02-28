# Generic inference between object and record

## Issue

See https://github.com/microsoft/TypeScript/issues/56821.

## Status

Resolved as `not planned`.

See https://github.com/microsoft/TypeScript/issues/56821#issuecomment-1859673099.
> This is intentional, if surprising. Normally `keyof` a string index signature is `string | number`, because the type is indexable by either. `Record`, however, is defined as a mapped type which produces a `keyof` of just `string`. ~Duplicate of~ Related to https://github.com/microsoft/TypeScript/issues/55706.
