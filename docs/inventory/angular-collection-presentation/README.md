# Angular collection presentation and transfer (#134)

Start with the [generated index](index.md) and [scoped validation](validation.md). Four family records account for 20 scoped files: twelve owned component, barrel and style sources and eight explicitly excluded supporting specifications and stories. The four components and one exported interface yield six entry-qualified exports. Family roots describe ownership, not a component count.

## Authorship and source boundaries

Edit `scripts/inventory/angular-collection-presentation.json`, not generated detail pages. The pilot schema, generator and reconciliation checks are reused unchanged. Regenerate with:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/angular-collection-presentation.json --out docs/inventory/angular-collection-presentation
```

The Angular sources reside in `packages/ng/src/{data-view,order-list,pick-list,timeline}/`. DataView, OrderList and PickList are exported only through the package root (`packages/ng/src/index.ts` re-exports each family index, which in turn star-exports the component); the manifest has no secondary entry for them, so their entries map to the component source file because the barrel uses a star re-export. Timeline is exported from the root and from the `./timeline` manifest entry. `UOrderListButtonProps` is the only exported interface. Every style module is a local source-only `{css, classes}` object; only timeline's imports `@ultimate/uix-styles`. The four `package.ultimate.ng.<family>` identities alias these local records for #134; external base, icon and preset identities remain explicitly pending their owning tickets; the listbox (#116) and paginator (#131) identities belong to other scopes whose inventories are already recorded, and are referenced here as external reconciled identities rather than described again.

All four extend `UBaseComponent`. Aura registers a preset for each family. Every family here has a component-metadata record, and each record links it. Manifest targets establish declared availability, not publication or artifact integrity. Prime references are neutral provenance, without parity judgments.

## Executed inventory checks

The source baseline is `f3918c3b79710309009e0d41bd13a1939765031d` on branch `fix/327-failing-checks`; checks use Node `v24.15.0` from the prescribed nvm PATH. The scoped test checks all tracked source files and public exports, source declarations and anchors, local aliases, invalid ownership/export/reference mutations and deterministic views. These checks validate accounting and references, not rendered product behavior; authored interpretations require review. Scoped validation reports no problems and deliberately does not assert platform completeness.

## Product execution and CI configuration

At the source revision above, Node 24.15.0 ran `pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false` against already-built workspace packages. Exit 0; 107 files and 1670 tests passed (full Angular suite). See [captured run](product-run.json). Warnings NG8113, NG8102 and NG0912 were printed. Only the spec assertions are verified; no browser, visual, publication or remote CI run. CI conditionally runs root `pnpm run test` and also runs `node --test scripts/inventory/*.test.mjs`; observed configuration, no remote execution or branch protection verification.

## Notable source observations

DataView renders each item as interpolated text from `itemTemplate`, so its item rendering is limited to the string returned by that function; its loading spinner is recorded as a scope exception (GAP-124). OrderList and PickList duplicate the same private `MatchMode`, `field` and `matches` helpers that DataView also carries. Timeline takes its structural CSS from `@ultimate/uix-styles/timeline`, which branches on `align` and `layout` (#275). OrderList and PickList choose between `UListbox` and CDK drag-and-drop rendering by the `dragdrop` input. These are descriptions of the present implementation, not product repairs or parity judgments.
