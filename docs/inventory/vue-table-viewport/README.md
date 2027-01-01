# Vue table and viewport data inventory (#133)

## Scope and maintenance

Start with the [generated index](index.md) and [scoped validation](validation.md). Three family records account for all 21 scoped files: 12 implementation, base, barrel and style files are owned, and nine specs, stories and API documents are excluded with reasons. Root and secondary entries expose each component and its base factory, for 12 entry-qualified exports. Declared distribution exports do not establish publication. No pilot record duplicates these families. Edit `scripts/inventory/vue-table-viewport.json`, not generated pages.

UTable composes UPaginator and UScroller. Source-only style modules and local table helpers are attributed to their family. Foundation, metadata, theme and UIX identities are pending their respective batches. Aura registers paginator; a table or scroller Aura key is not asserted. Prime references are neutral provenance, not a parity assessment.

## Product execution

Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`. Node 24.15.0 was used. The bounded command below passed with the repository default Vitest config: three files and 109 tests.

```sh
NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/table/ src/paginator/ src/scroller/ --maxWorkers=1 --no-file-parallelism
```

Existing workspace package `dist` outputs (newer than every non-spec source file) were used; no build was run for this pass. The run does not verify visual CSS or browser layout. See [product-run.json](product-run.json) for the matching recorded run. No remote CI run was observed. The existing conditional non-docs CI Test step calls the root test script, which includes the Vue tests; that is workflow configuration, not evidence of a remote run. The inventory Node tests run in the separate CI step "Inventory tests" (`node --test scripts/inventory/*.test.mjs`).

## Source observations

Read at the revision above and not exercised in a browser. `UTable` slices `filteredValue` for the current page even when `lazy` is set, and its virtual rows are offset by `index * itemSize` inside scroller content that is already translated by `first * itemSize`.

## Inventory verification

Run `node --test scripts/inventory/vue-table-viewport.test.mjs` and `node --test scripts/inventory/*.test.mjs`. Generate and validate with `node scripts/inventory/pilot.mjs --root . --input scripts/inventory/vue-table-viewport.json --out docs/inventory/vue-table-viewport`; repeat generation to check byte stability. This bounded discovery checks files, mapped named exports and anchors; authored interpretations require review and do not assert platform completeness. No TypeScript source is changed.
