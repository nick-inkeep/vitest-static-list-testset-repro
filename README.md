# Vitest static list `testSet.has(f)` reproduction

Minimal reproduction showing `vitest list --json` reporting an extra phantom test `f` at `set.test.js:6:10` for `testSet.has(f)`.

```sh
npm install
npm run list:static
npm run list:dynamic
npm test
```

- `npm run list:static`: lists `real test` and `f`
- `npm run list:dynamic`: lists only `real test`
- `npm test`: runs and passes 1 test (`real test`)
