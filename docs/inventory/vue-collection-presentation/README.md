# Vue collection presentation and transfer inventory (#136)

## Scope and maintenance

Start with the [generated index](index.md) and [scoped validation](validation.md). Five family records account for 35 scoped files: 20 owned component, base factory, barrel and style files, and 15 supporting specs, stories and API documents excluded with reasons. Family names bound the scope rather than determining the product count. Edit `scripts/inventory/vue-collection-presentation.json`, not generated pages.

Each family is exported from the package root barrel and from a `./<family>` manifest subpath with the same named surface; declared distribution paths do not establish publication. Family barrels export the `.vue` component. Only timeline also exports its base factory `createBaseTimeline`; the other base factories and all style modules are source files that the barrels do not expose.

All five use Vue core base and styling and have Aura preset registrations. Data-view composes the paginator, and order-list and pick-list compose the listbox; those identities are already recorded by the completed #133 and #118 scopes. Organization-chart uses the `SelectionMode` type from UIX data. Every family here has a component-metadata record, and each record links it. Organization-chart and timeline import `@ultimate/uix-styles`. Remaining external identities stay with their owning tickets. Prime references in source are provenance context, without parity judgments.

## Product execution

Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`. Product sources were not changed. Commands use Node v24.15.0 and Vitest 2.1.9 with the default Vue package config. Workspace dependencies were already built.

```sh
pnpm --filter @ultimate/vue exec vitest run src/data-view/ src/order-list/ src/organization-chart/ src/pick-list/ src/timeline/
```

Five files and 64 tests passed: pick-list 22, order-list 14, organization-chart 12, timeline 10 and data-view 6. The [captured run](product-run.json) does not establish browser, visual or exhaustive behavior.

The configured non-docs CI Test step invokes root `pnpm run test`, which includes the Vue test script, conditional on its workflow dependencies and scope. This describes configuration only: no remote run was observed and no branch-protection claim is made. `test:scripts` covers provenance tests only; the inventory tests run in the separate CI step "Inventory tests".

## Inventory verification

Run `node --test scripts/inventory/vue-collection-presentation.test.mjs` and `node --test scripts/inventory/*.test.mjs`. Regenerate scoped views with `node scripts/inventory/pilot.mjs --root . --input scripts/inventory/vue-collection-presentation.json --out docs/inventory/vue-collection-presentation`; this does not replace authored input or this README. Inventory checks do not verify rendered product behavior.

## Source observations, not repaired

Data-view declares no filter and renders items as interpolated text of `itemTemplate`. Order-list and pick-list each carry their own selection, move and identity logic. Timeline takes its structural CSS from `@ultimate/uix-styles/timeline`, which branches on `align` and `layout`, and its events are keyed by `dataKey` or index (#275). Organization-chart nodes are focusable only when `selectionMode` is set and have no arrow-key navigation. Pick-list `responsive` and `breakpoint` only set `grid-template-columns` on a root that its style lays out with `display: flex`, and no narrow class is added, so the source shows no layout effect for them. These are descriptions of the present implementation, not product repairs, parity judgments or a request to change behavior.
