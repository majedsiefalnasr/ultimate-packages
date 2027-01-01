# Angular compound disclosure and step navigation (#128)

**Stepper refresh (#271)** — [angular.stepper](angular.stepper.md) describes the current Stepper source. The JSON revision and earlier verification results retain their historical scope. [Validation](validation.md) retains its historical scoped revision and result; scoped inventory tests pass against the current checkout.

Start with the [generated index](index.md) and [scoped validation](validation.md). Four family records account for all 35 scoped files: 22 owned runtime, barrel, composition, public type and local style sources, plus 13 supporting specs, stories and generated API pages explicitly excluded with reasons. Family folders are workload boundaries, not component counts: 20 public names (components and public interfaces, including the two Stepper template contexts) are exposed through both root and secondary entries (40 entry-qualified exports).

## Authorship and source boundaries

Edit `scripts/inventory/angular-disclosure-steps.json`, not generated detail pages. The existing pilot schema, generator and coverage/reference checks are reused unchanged. Regenerate with:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/angular-disclosure-steps.json --out docs/inventory/angular-disclosure-steps
```

The requested `packages/angular/src/` path does not exist at this revision. Actual Angular evidence is `packages/ng/src/{accordion,tabs,stepper,steps}/`, matching the closest Angular inventory sibling and package `@ultimate/ng`. Root-barrel links and manifest secondary entries are checked independently; declared dist targets do not prove publication or built artifact availability. No pilot record covers these families. Reconciled `package.ultimate.ng.<family>` identities alias these local records for #128, never same-ticket pending deferrals.

Accordion owns one component, three public interfaces and a source-only style parameter interface. Tabs owns five public components; Stepper owns seven; Steps owns one and imports the shared UMenuItem type. Each local style module is source-only, not a barrel export. Tabs, Stepper and Steps use inline class-resolver parameter types, not invented named interfaces. No additional owned factory, directive, hook or base class exists in these roots. Private/protected helpers and local constants belong to the owning family record.

Foundation relationships follow actual UBaseComponent imports; Steps alone additionally imports ng-core UMenuItem. Base theme-variable registration, local dt() CSS and actual Aura registry entries establish the indirect theme relationships. The stepper and steps style modules import `@ultimate/uix-styles`. Every family here has a component-metadata record, and each record links it. External foundation identities remain pending under #148 and themes under #151. Prime source comments remain neutral provenance references, without parity or gap judgments.

## Executed inventory checks

Source baseline: `f3918c3b79710309009e0d41bd13a1939765031d`, branch `fix/327-failing-checks`. All checks used Node `v24.15.0` from the prescribed nvm PATH and installed dependencies; no install, commit, push, branch switch or product-source repair was performed.

At this revision, `node --test scripts/inventory/angular-disclosure-steps.test.mjs` passed all four tests; scoped ESLint, Prettier formatting and pilot generation also passed. The suite checks scoped files/public exports, declaration ownership, specific family contracts, evidence anchors, local aliases, invalid ownership/export/reference mutations and byte-exact deterministic generation. Anchor presence establishes references; owner review remains necessary for semantic interpretation. Global completeness remains deliberately unasserted (`complete: false`).

## Product execution and CI configuration

Node 24.15.0 ran `pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false` at the source revision above, against already-built workspace package dist. Exit 0; 107 files and 1670 tests passed. NG8113, NG8102 and NG0912 warnings were printed. See [captured run](product-run.json). Only spec assertions are verified; no browser, visual, publication or remote CI run. CI conditionally runs root `pnpm run test` and runs `node --test scripts/inventory/*.test.mjs`; configuration evidence only.

## Notable source observations

Accordion's event index is a panel value, not a positional index, and nullish external value falls back to internalValue. Tabs selection schedules its ink-bar measurement; external updateValue only changes the model and does not directly measure the bar. Stepper's exact disabled expression is `!active && (linear || disabled)`, so linear blocks every non-active header and active headers remain enabled even with disabled input; programmatic updateValue/activate do not enforce gating. Steps never mutates activeIndex: consumers own selection state, and readonly blocks clicks even on the focusable active item. These observations describe implementation, not newly repaired defects or rendered parity judgments.
