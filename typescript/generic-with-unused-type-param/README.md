# Generic with unused type params

## Issue

See https://github.com/microsoft/TypeScript/issues/62901.

## Status

Resolved as `not planned`.

See https://github.com/microsoft/TypeScript/issues/62901#issuecomment-3657333643.
> `J<string>` is exactly the same as `J<number>` in your second case. So when you say this is `J<string>`, then you implicitly also say this is `J<number>` and this is `J<string | number>`.

See https://github.com/microsoft/typescript/wiki/faq#why-is-astring-assignable-to-anumber-for-interface-at--.
> In general, you should never have type parameters which are unused. The type will have unexpected compatibility (as shown here) and will also fail to have proper generic type inference in function calls.
