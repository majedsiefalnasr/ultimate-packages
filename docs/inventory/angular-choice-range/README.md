# Angular choice and range inputs — issue #113

Implements live [#113](https://github.com/majedsiefalnasr/ultimate-packages/issues/113)
under [#98](https://github.com/majedsiefalnasr/ultimate-packages/issues/98).
Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`.
Start at the [generated index](index.md) and [validation](validation.md).
This is bounded coverage, not platform closeout, parity or defect-free certification.

## Authorship and ownership

Edit `scripts/inventory/angular-choice-range.json`, not generated details. The existing
pilot pipeline and family-alias resolution are reused unchanged. Scope: checkbox,
radio-button, toggle-button, toggle-switch, select-button, rating, slider and knob under
`packages/ng/src`. Each family owns its index, component and style module. `spec.ts` and
`stories.ts` files, plus the generated `*.api.mdx` pages, are explicit supporting-file exclusions;
every scoped file has an owner or exclusion. `select-button` has no
`@ultimate/ng/select-button` manifest subpath (root entry only); the other seven do.
`USelectButton` composes `UToggleButton`, recorded as a relationship to the
`package.ultimate.ng.toggle-button` alias.

Family aliases (`package.ultimate.ng.<family>`) resolve to the eight records; none are
same-ticket pending. Identities owned by other tickets (ng-core base classes, themes
presets, uix-styles checkbox, component-metadata records) stay explicitly pending with
their owning ticket in validation; relationships here do not complete those tickets.
Theme links to the Aura registry keys were checked against
`packages/themes/src/presets/aura/index.ts`. Every family here has a component-metadata record, and each record links it.

Regenerate and validate from a checkout with dependencies, under Node 24.15.0:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/angular-choice-range.json --out docs/inventory/angular-choice-range
node --test scripts/inventory/*.test.mjs
pnpm exec eslint scripts/inventory/angular-choice-range.test.mjs
pnpm exec prettier --check scripts/inventory/angular-choice-range.json scripts/inventory/angular-choice-range.test.mjs docs/inventory/angular-choice-range
```

## Executed evidence

At this revision, `node --test scripts/inventory/angular-choice-range.test.mjs`
passed all five tests. Scoped ESLint, Prettier formatting and pilot regeneration
also passed using the installed workspace tooling.

## Product check

Runtime: Node `v24.15.0`. At the source revision above, executed:

```sh
pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false
```

**Passed, exit 0:** 107 test files, 1670 tests (the whole Angular package,
including the specs of the eight families here), against already-built workspace
`packages/*/dist`. Only the spec assertions are verified; no browser, visual or
remote CI run. The run is recorded in [product-run.json](product-run.json). CI's
conditional root `pnpm run test` step and its
`node --test scripts/inventory/*.test.mjs` step are configuration evidence, not
an observed remote result.

## Local review

Standards and Spec reviews were done directly without spawning. Standards: existing
inventory API/schema reused, no pipeline or product changes, no new dependencies,
English artifacts, scoped staging. Spec: inputs, outputs, base tiers, accessor wiring,
composition, style helpers and manifest subpaths were read from source; byte-exact
generation and preserved authorship are tested. Owner review remains outstanding.
