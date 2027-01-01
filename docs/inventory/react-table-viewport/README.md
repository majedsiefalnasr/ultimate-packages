# React table and viewport data inventory (#132)

## Read and maintain

Start with the [generated index](index.md) and [scoped reconciliation](validation.md). Four family records account for 24 scoped files: 12 owned implementation, barrel and style files, and 12 supporting specs, stories and API documents excluded with reasons. Family names bound the scope rather than determining the product count. No pilot record covers these families.

The authored input is `scripts/inventory/react-table-viewport.json`. Edit it rather than generated detail pages. The pilot generator reconciles public barrel exports, source ownership, evidence and relationships. Root and secondary package entry points expose the same named surface; declared distribution paths do not establish publication. `UTableSortEvent` and the style modules are source exports that the family barrels do not expose.

Table composes paginator and scroller. All four use React core base and styling; table, paginator and scroller use shared UIX data and style sources, and table also uses UIX object utilities. Aura registers paginator; no matching registration was found for the other three. Component metadata records exist for all four families. External identities remain pending under their owning tickets. Metadata and theme registrations do not establish runtime integration or rendered appearance. Prime references in source are provenance context, without parity judgments.

## Executed inventory verification

Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`. Product sources were not changed. Commands use Node v24.15.0.

- `node --test scripts/inventory/react-table-viewport.test.mjs` checks file accounting, public entries, declarations, evidence, ownership, references and deterministic generated views.
- `node scripts/inventory/pilot.mjs --root . --input scripts/inventory/react-table-viewport.json --out docs/inventory/react-table-viewport` regenerates scoped views without replacing authored input or this README.
- Inventory checks do not verify rendered product behavior. No TypeScript source was changed.

## Product execution and CI configuration

The following command passed:

```sh
NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/react exec vitest run src/table/ src/paginator/ src/scroller/ src/data-scroller/ --config /private/tmp/327-D3-vitest.config.mjs --maxWorkers=1 --no-file-parallelism
```

The temporary configuration was `export default { css: { postcss: { plugins: [] } }, test: { environment: "jsdom", globals: true, setupFiles: ["./vitest.setup.ts"] } };`. It bypasses the host ancestor `/Users/majedsiefalnasr/postcss.config.mjs`, so PostCSS plugin processing was not exercised. Vitest 2.1.9 on Node v24.15.0 passed 128 tests across four files: table 70, paginator 7, scroller 32 and data-scroller 19. The run used HEAD `9829478e`, whose `packages/*/src` matches the source revision, and the already-built workspace dependency output. The [captured run](product-run.json) records the command and source revision; it does not establish browser, visual or exhaustive behavior.

The configured non-docs CI Test step invokes root `pnpm run test`, recursively including React's `vitest run`, conditional on its workflow dependencies and scope. This describes configuration only: no remote run was observed and no branch-protection claim is made. A separate Inventory tests step runs `node --test scripts/inventory/*.test.mjs`; `test:scripts` covers provenance tests only.

## Source observations, not repaired

These come from reading the source. No browser check or new product test was run for them, and they do not request a repair.

- Table accepts `onFilter`, `cellEditValidator`, `onCellEditComplete` and `onCellEditCancel` without invoking them. Its custom filter mode returns false.
- Table's virtualized mode renders `UScroller` without a height, while the shared scroller stylesheet applies `contain: strict`, so the viewport is likely to collapse to zero height unless the application sizes it.
- In the same mode, `UScroller` translates its content by `first * itemSize` and Table also places each row at `index * itemSize`, so a scrolled viewport is likely to offset the rows twice.
- Virtualized rows ignore paginator slicing, grouping, the selection, expansion and edit columns, and the loading and empty states. Keyboard navigation is limited to mounted rows.
- The select-all checkbox state reads `value`, not the rows with saved edits; with `compareSelectionBy="deepEquals"` it can stay unchecked after select-all.
- Column headers sort on click only; they have no keyboard handler or tab stop.
- Data-scroller accumulates loaded items independently of scroller's windowed rendering. Its mount effect calls `load()`, which is not guarded against React StrictMode running effects twice.
- Data-scroller's `rows` defaults to 0, so eager mode renders no items unless `rows` is set.
