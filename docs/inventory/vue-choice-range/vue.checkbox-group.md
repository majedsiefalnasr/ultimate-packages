# Vue UCheckboxGroup

ID: vue.checkbox-group

Framework: vue; availability: public

## Authored interpretation

Container that holds one array value for the UCheckbox components in its slot, with a shared input name and invalid state.

## Framework surface

UCheckboxGroup (Options API SFC CheckboxGroup.vue, name "UCheckboxGroup", inheritAttrs false) and createBaseCheckboxGroup (BaseCheckboxGroup.ts) plus checkboxGroupStyleModule (checkbox-group-style.ts; not re-exported from index.ts). Base factory chain: createBaseCheckboxGroup extends createBaseEditableHolder({componentName: "checkboxgroup", styleModule: checkboxGroupStyleModule}) (modelValue, defaultValue, update:modelValue, value-change, dValue, writeValue), as PrimeVue 4.5.5's BaseCheckboxGroup does, so cx, unstyled, per-instance dt and pt come from the shared base chain. Declared props: name and invalid (plus the inherited modelValue and defaultValue). It provides itself as $pcCheckboxGroup, which every child UCheckbox injects: children read dValue, write through writeValue, and take groupName and invalid. groupName starts as the name prop; mounted fills it with uuid('checkbox-group-') from @ultimate/uix-utils when no name is passed, and the name watcher does the same when name is cleared. Template: a root div with cx('root') and ptmi('root') around the default slot. checkboxGroupStyleModule imports the shared @ultimate/uix-styles/checkboxgroup module (.u-checkbox-group, display inline-flex) and defines the root class u-checkbox-group u-component. The Aura preset has no checkboxgroup key, so no theme link is recorded. The @primevue/forms integration is not ported (left to the separate Vue Forms spec). The group is Vue-only: PrimeNG and PrimeReact have no CheckboxGroup (ADR-106). UCheckboxGroup and createBaseCheckboxGroup are named exports from both @ultimate/vue and @ultimate/vue/checkbox-group. Metadata: CHECKBOX_GROUP_METADATA.

## Public exports

@ultimate/vue#UCheckboxGroup
@ultimate/vue/checkbox-group#UCheckboxGroup
@ultimate/vue#createBaseCheckboxGroup
@ultimate/vue/checkbox-group#createBaseCheckboxGroup

## Owned source and evidence

packages/vue/src/checkbox-group/BaseCheckboxGroup.ts
packages/vue/src/checkbox-group/CheckboxGroup.vue
packages/vue/src/checkbox-group/index.ts
packages/vue/src/checkbox-group/checkbox-group-style.ts

```text
packages/vue/src/checkbox-group/CheckboxGroup.vue: name: "UCheckboxGroup"
packages/vue/src/checkbox-group/CheckboxGroup.vue: inheritAttrs: false,
packages/vue/src/checkbox-group/CheckboxGroup.vue: v-bind="ptmi('root')"
packages/vue/src/checkbox-group/CheckboxGroup.vue: this.groupName = this.groupName || uuid("checkbox-group-");
packages/vue/src/checkbox-group/BaseCheckboxGroup.ts: extends: createBaseEditableHolder({
packages/vue/src/checkbox-group/BaseCheckboxGroup.ts: componentName: "checkboxgroup",
packages/vue/src/checkbox-group/BaseCheckboxGroup.ts: return { $pcCheckboxGroup: this };
packages/vue/src/checkbox-group/checkbox-group-style.ts: import { style as checkboxGroupCss } from "@ultimate/uix-styles/checkboxgroup";
packages/vue/src/checkbox-group/checkbox-group-style.ts: export const checkboxGroupStyleModule
packages/vue/src/checkbox-group/index.ts: createBaseCheckboxGroup
packages/vue/src/index.ts: export * from "./checkbox-group";
packages/vue/package.json: "./checkbox-group": {
```

## Relationships

package.ultimate.vue.checkbox-group → [vue.checkbox-group](vue.checkbox-group.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.vue.checkbox → [vue.checkbox](vue.checkbox.md) (reconciled family alias)
package.ultimate.uix-styles.checkboxgroup (pending cross-batch)
package.ultimate.uix-utils.root (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, declared props and shared style module exist in source with a colocated spec; source inspection is not a passing test."
  },
  {
    "state": "verified",
    "behavior": "The nine scoped Vue choice and range families pass their own spec files.",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/checkbox/ src/checkbox-group/ src/radio-button/ src/toggle-button/ src/toggle-switch/ src/select-button/ src/rating/ src/slider/ src/knob/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest 2.1.9: Test Files 9 passed (9); Tests 173 passed (173); exit 0",
    "limitations": "Vitest component tests only; no browser rendering, build, publication or accessibility audit. The run covers the nine families together, not this record alone.",
    "run": "docs/inventory/vue-choice-range/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/vue test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. The inventory Node tests are run by the separate CI step \"Inventory tests\" (node --test scripts/inventory/*.test.mjs), not by test:scripts, whose glob is provenance-only.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
