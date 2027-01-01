# Angular table and viewport data (#131)

Start with the [generated index](index.md) and [scoped validation](validation.md). Three family records account for 18 scoped files: nine owned component, barrel and style sources and nine explicitly excluded supporting specifications, stories and generated API documentation files. The three components and eight exported interfaces yield 21 entry-qualified exports. Family roots describe ownership, not a component count.

## Authorship and source boundaries

Edit `scripts/inventory/angular-table-viewport.json`, not generated detail pages. The pilot schema, generator and reconciliation checks are reused unchanged. Regenerate with:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/angular-table-viewport.json --out docs/inventory/angular-table-viewport
```

The Angular sources reside in `packages/ng/src/{table,paginator,scroller}/`. Table's root barrel exports `UTable`, but there is no `./table` manifest entry and `UTableColumn` is source-only. Paginator and Scroller export their components and their event/context and range interfaces from root and secondary entries. Local style modules, constants and private/protected helpers belong to their family records. No pilot record covers these families. The three `package.ultimate.ng.<family>` identities alias these local records for #131; external foundations, style, metadata and preset identities remain explicitly pending their owning tickets.

All three extend `UBaseComponent` and use shared UIX styles. Paginator is registered in Aura; no Table or Scroller registry entry is inferred. Metadata records refer to each Angular source; generated API MDX is supporting material rather than an extra runtime export. Manifest targets establish declared availability, not publication or artifact integrity. Prime references are neutral provenance, without parity judgments.

## Verification at the current revision

The source revision is `f3918c3b79710309009e0d41bd13a1939765031d`. The three records were re-read against owned source (#327); source comments were not reviewed. The scoped inventory tests check ownership, exports, declarations, references and generated views.

The [captured run](product-run.json) reports 147 passing Angular unit tests across three files (Table 95, Paginator 16, Scroller 36) using Node 24.15.0. Workspace dependency dist artifacts were already present; the build was not rerun. Angular warnings NG8113 and NG8102 were not repaired. Browser, accessibility, visual, Storybook, full package build, publication and remote CI checks were not run.

CI's non-docs Test step runs root pnpm run test, recursively including Angular testing. Commit 66ad1251 after the source revision adds a separate Inventory tests step. This is configuration evidence.

Table's declared rowsPerPageOptions and lazyLoadOnInit are unused; editMode cell is unimplemented. Virtual mode has potential double row offsets and requires an external height. Paginator's Next and Last are enabled when pageCount is zero. Scroller emits an initial lazy range and subsequent changed ranges. These observations are from source, without browser verification.
