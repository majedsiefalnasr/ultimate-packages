# React collection presentation and transfer inventory (#135)

## Read and maintain

Start with the [generated index](index.md) and [scoped validation](validation.md). Five family records account for 30 scoped files: 15 owned component, barrel and style files, and 15 supporting specs and stories excluded with reasons. Family names bound the scope rather than determining the product count.

The authored input is `scripts/inventory/react-collection-presentation.json`. Edit it rather than generated detail pages. The pilot generator reconciles public barrel exports, source ownership, evidence and relationships. Each family is exported from the package root barrel and from a `./<family>` manifest subpath with the same named surface; declared distribution paths do not establish publication. The family `index.ts` files star-export the component module. Style modules are source exports of their style files and are not exposed by the family barrels.

All five use React core base and styling and have Aura preset registrations. Data-view composes the paginator owned by #132; organization-chart uses the `SelectionMode` type from UIX data. Order-list and pick-list implement their own listbox markup and do not import the listbox component. Every family here has a component-metadata record, and each record links it. Organization-chart and timeline import `@ultimate/uix-styles`. The paginator identity is already recorded by #132; remaining external identities stay with their owning tickets. Prime references in source are provenance context, without parity judgments.

## Executed inventory verification

Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`. Product sources were not changed. Commands use Node v24.15.0.

- `node --test scripts/inventory/react-collection-presentation.test.mjs` checks file accounting, public entries, declarations, evidence, ownership, references and deterministic generated views.
- `node scripts/inventory/pilot.mjs --root . --input scripts/inventory/react-collection-presentation.json --out docs/inventory/react-collection-presentation` regenerates scoped views without replacing authored input or this README.
- Inventory checks do not verify rendered product behavior. No TypeScript source was changed.

## Product execution and CI configuration

```sh
pnpm --filter @ultimate/react exec vitest run src/data-view/ src/order-list/ src/organization-chart/ src/pick-list/ src/timeline/
```

[Recorded result](product-run.json) under Node v24.15.0 with the existing workspace dependencies and build output:

```text
Vitest: Test Files 5 passed (5)
Tests 78 passed (78)
```

These are local jsdom unit tests; browser rendering, visual appearance, packaging and remote CI remain unverified.

The configured non-docs CI Test step invokes root `pnpm run test`, recursively including React's `vitest run`, conditional on its workflow dependencies and scope. A separate `ci.yml` step runs `node --test scripts/inventory/*.test.mjs`; `test:scripts` covers provenance tests only. This describes configuration only: no remote run was observed and no branch-protection claim is made.

## Source observations, not repaired

Data-view accepts `loadingIcon` as a React node but has no filter. Order-list and pick-list each carry private `MatchMode`, `field` and `matches` helpers whose query handling differs (order-list accepts an array for `in`, pick-list a comma-separated string), and data-view carries its own `field`. Timeline takes its structural CSS from `@ultimate/uix-styles/timeline`, which branches on `align` and `layout` (#275). Organization-chart holds expanded state in a root map keyed by path, chunks children into rows of up to 10 (hidden via `visibility: hidden`), and keys nodes by `node.key ?? index` (or `rowIndex * 10 + index` for children without keys).
