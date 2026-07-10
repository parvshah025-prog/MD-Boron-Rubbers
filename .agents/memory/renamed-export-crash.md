---
name: Renamed data export crashes
description: Why renaming a named export in a shared data file can crash the whole app even when most files were updated
---

When refactoring a shared `src/data/*.ts` file (e.g. renaming `products` to `allProducts`), every importer must be updated in the same pass.

**Why:** In Vite dev mode, a leftover import of a no-longer-existing named export throws a hard `SyntaxError: does not provide an export named 'X'` at runtime for the whole app (not just the page using it), even though `tsc` may not catch it immediately if that file wasn't part of the last edited set. This has caused full-site crashes in the BRI website project after `products.ts` was refactored but `Home.tsx` still imported the old name.

**How to apply:** After renaming/removing an export from a widely-imported data/util file, grep the whole `src/` tree for the old import name before considering the refactor done. Don't rely solely on typecheck output from files you just touched — run the full package typecheck and check dev server logs after the change.
