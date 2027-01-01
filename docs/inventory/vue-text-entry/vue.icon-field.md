# Vue UIconField and UInputIcon

ID: vue.icon-field

Framework: vue; availability: public

## Authored interpretation

Icon-adornment wrapper pair positioned by CSS around a slotted input.

## Framework surface

UIconField (IconField.vue) and UInputIcon (InputIcon.vue) with createBaseIconField (BaseIconField.ts) and createBaseInputIcon (BaseInputIcon.ts), plus iconFieldStyleModule and inputIconStyleModule (icon-field-style.ts). Base chain: createBaseComponent directly (componentNames iconfield and inputicon); both declare no props of their own (inheriting unstyled, dt, pt and ptOptions) and no emits, and there is no iconPosition prop. Both set inheritAttrs: false and bind ptmi('root') on the root. UIconField is a root div rendering the default slot; UInputIcon is a root span rendering the default slot with aria-hidden="true" placed before the bound attributes, so an aria-hidden attribute or a pt entry replaces it. Leading or trailing placement is resolved by .u-input-icon:first-child and :last-child CSS against DOM order, and the padding rules key on u-inputtext and p-inputwrapper through the shared @ultimate/uix-styles/iconfield module (ADR-082, ADR-091). inputIconStyleModule has an empty css string; the shared CSS lives in iconFieldStyleModule. The Aura registry key for this family is iconfield; there is no inputicon key. Metadata: ICON_FIELD_METADATA.

## Public exports

@ultimate/vue#UIconField
@ultimate/vue/icon-field#UIconField
@ultimate/vue#createBaseIconField
@ultimate/vue/icon-field#createBaseIconField
@ultimate/vue#UInputIcon
@ultimate/vue/icon-field#UInputIcon
@ultimate/vue#createBaseInputIcon
@ultimate/vue/icon-field#createBaseInputIcon

## Owned source and evidence

packages/vue/src/icon-field/BaseIconField.ts
packages/vue/src/icon-field/BaseInputIcon.ts
packages/vue/src/icon-field/IconField.vue
packages/vue/src/icon-field/InputIcon.vue
packages/vue/src/icon-field/icon-field-style.ts
packages/vue/src/icon-field/index.ts

```text
packages/vue/src/icon-field/IconField.vue: name: "UIconField"
packages/vue/src/icon-field/InputIcon.vue: aria-hidden="true"
packages/vue/src/icon-field/icon-field-style.ts: export const iconFieldStyleModule
packages/vue/src/icon-field/icon-field-style.ts: export const inputIconStyleModule
packages/vue/src/icon-field/BaseIconField.ts: export function createBaseIconField
packages/vue/src/icon-field/BaseInputIcon.ts: export function createBaseInputIcon
packages/vue/src/index.ts: export * from "./icon-field";
packages/vue/package.json: "./icon-field": {
```

## Relationships

package.ultimate.vue.icon-field → [vue.icon-field](vue.icon-field.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.iconfield (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, declared props and local style module exist in source with a colocated spec; source inspection is not a passing test."
  },
  {
    "state": "verified",
    "behavior": "The bounded Vue product specs for the text-entry families passed in one local run.",
    "run": "docs/inventory/vue-text-entry/product-run.json",
    "command": "NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/input-text/ src/textarea/ src/input-mask/ src/input-otp/ src/password/ src/input-chips/ src/float-label/ src/ifta-label/ src/icon-field/ src/input-group/ --maxWorkers=1 --no-file-parallelism",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Test Files  10 passed (10)\nTests  137 passed (137)",
    "limitations": "A single local run on Node 24.15.0 with the repository default Vitest config; existing workspace package dist outputs (newer than every non-spec source file) were used, not rebuilt for this run. CSS processing, visuals and browser layout are not verified; not a remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/vue test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. Scoped inventory Node tests run in the separate CI step 'Inventory tests' (node --test scripts/inventory/*.test.mjs, if !cancelled()), not through test:scripts.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
