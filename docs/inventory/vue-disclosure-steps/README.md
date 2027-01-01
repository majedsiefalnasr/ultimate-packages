# Vue compound disclosure and step navigation (#130)

Source facts were inspected at `f3918c3b79710309009e0d41bd13a1939765031d`.

Start with the [generated index](index.md) and [scoped validation](validation.md). Seven family records account for all 51 tracked scoped files: 35 owned source/barrel files and 16 excluded supporting specs, stories and generated API pages. The family boundaries contain 16 public components, seven public factories and the public accordion style module: 24 named symbols exposed by both root and secondary entries, for 48 entry-qualified exports. Folder counts are not component counts.

## Authorship and boundaries

Edit `scripts/inventory/vue-disclosure-steps.json`, not the generated pages. Regenerate using the existing pilot:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/vue-disclosure-steps.json --out docs/inventory/vue-disclosure-steps
```

The package root, manifest secondary exports and tsup entries are checked independently. The bounded `.` mappings name only the selected family source barrels reached through the root file's verified `export *` statements; no family barrel is presented as the package root source, and the full root export graph remains outside this pilot. Manifest entries are not evidence of publication. The accordion panel, header and content have their own public factories and entries but share the root accordion style. The accordion style module is public; the tabs, stepper and steps style modules and `UStepperSeparator` are owned source-only implementation. No family-specific named public types or extra part factories are declared. No existing pilot record owns these families. The seven package identities alias their local records; Vue core base/styling (#150) and theme presets (#151) remain pending external identities. Source imports, local `dt()` CSS, base style registration and Aura preset entries motivate those relationships. The records and scoped tests explicitly capture the local CSS for Accordion and Tabs, shared UIX CSS for Stepper and Steps, and dedicated component metadata records for all seven families. Prime references are neutral provenance, not parity assessments.

## Product execution and limitations

The scoped product run at this revision used `pnpm --filter @ultimate/vue exec vitest run src/accordion/ src/tabs/ src/stepper/ src/steps/` and passed 98 tests across five files. See [run evidence](product-run.json). The historical host PostCSS and missing workspace-build failures remain in [attempt evidence](product-attempts.json). This is a local jsdom unit run.

The existing `.github/workflows/ci.yml` test step conditionally runs root `pnpm run test` for non-docs classifications. The root `package.json` test script runs the theme suite and then recursively runs package tests, including the Vue product suite. This is workflow configuration, not an observed remote CI run or branch-protection claim. The separate Inventory tests CI step runs `node --test scripts/inventory/*.test.mjs` even on docs-only changes. The root `test:scripts` command runs provenance tests. No workflow configuration was changed.

## Source observations

Accordion event `index` is the selected value, and its header does not implement arrow navigation or select-on-focus behavior. Tabs accepts `lazy` and `scrollable`, but the panel remains mounted with `v-show` and the list does not consult `scrollable`. Stepper disables only non-active steps under `linear` or their own disabled prop, while its panel callback does not enforce linear gating. Steps mirrors the externally supplied `activeStep` and updates internal selection on writable interaction, emitting `update:activeStep`. Accordion headers and content have no explicit ARIA ID linkage; Tabs likewise has no explicit tab/panel linkage and all tabs have tabindex -1 when value matches none. Stepper tabs have no aria-selected. These are source observations, not product changes.

The inventory tests check file disposition, public entries, declaration ownership, selected interpretation terms, relationships and deterministic generated views. Regenerate the views and run the scoped inventory tests with `node --test scripts/inventory/vue-disclosure-steps.test.mjs`. Source anchors and these checks cannot replace human semantic review. Global completeness remains deliberately unasserted.
