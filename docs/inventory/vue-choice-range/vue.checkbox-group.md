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
    "state": "not-run",
    "behavior": "Bounded Vue product spec for the checkbox group was not executed for this inventory.",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/checkbox-group/",
    "outcome": "not-run",
    "revision": "4030a6a93a3892f939f5a10a3521909422c8e033",
    "limitations": "This inventory records source facts only; no product test result is claimed here. Presence of the spec file is not pass evidence."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/vue test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. Scoped inventory Node tests are not included in test:scripts (provenance-only glob).",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
