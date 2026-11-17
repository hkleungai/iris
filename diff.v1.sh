pnpm tsc --version && pnpm tsc
cat dist/main.d.ts > tsc.main.d.ts
pnpm tsgo --version && pnpm tsgo
cat dist/main.d.ts > tsgo.main.d.ts
git diff --no-index tsc.main.d.ts tsgo.main.d.ts > d.ts.diff
