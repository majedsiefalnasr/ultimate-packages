# Vue UAccordion

ID: vue.accordion

Framework: vue; availability: public

## Authored interpretation

Compound disclosure selection root.

## Framework surface

UAccordion provides $pcAccordion and owns selection state. createBaseAccordion declares value (String, Number or readonly unknown[], undefined), multiple (false) and selectOnFocus (false). A prop watcher synchronizes d_value; updateValue toggles single or multiple selection and emits update:value, then tab-open or tab-close with {originalEvent: undefined, index: newValue}; index is a value, not position. Default slot composes the separate panel, header and content entries. accordionStyleModule is publicly exported and shared by all four base factories; its local dt() CSS and class keys root, panel, header, toggleicon, contentRoot and content support cx. Factories return Options API components extending createBaseComponent, which registers component styles on mount. No Prime parity judgment is implied. No direct UIX style-module import exists for this scoped family. Metadata: ACCORDION_METADATA.

## Public exports

@ultimate/vue#UAccordion
@ultimate/vue/accordion#UAccordion
@ultimate/vue#createBaseAccordion
@ultimate/vue/accordion#createBaseAccordion
@ultimate/vue#accordionStyleModule
@ultimate/vue/accordion#accordionStyleModule

## Owned source and evidence

packages/vue/src/accordion/Accordion.vue
packages/vue/src/accordion/BaseAccordion.ts
packages/vue/src/accordion/accordion-style.ts
packages/vue/src/accordion/index.ts

```text
packages/vue/src/accordion/index.ts: UAccordion
packages/vue/src/accordion/Accordion.vue: this.$emit(active ? "tab-close" : "tab-open"
packages/vue/src/accordion/BaseAccordion.ts: selectOnFocus
packages/vue/src/index.ts: export * from "./accordion";
.github/workflows/ci.yml: run: pnpm run test
packages/themes/src/presets/aura/index.ts:     accordion,
packages/vue-core/src/base/base-component.ts: registerComponentStyle(componentName, styleModule);
package.json: "test": "pnpm --filter @ultimate/themes run test && pnpm -r --filter '!@ultimate/themes' --if-present run test"
packages/vue/package.json: "test": "vitest run"
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
vue.accordion-panel
vue.accordion-header
vue.accordion-content
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The documented public entries and family implementation are source-present."
  },
  {
    "state": "ci-enforced",
    "behavior": "Existing CI conditionally runs the root product-test script for non-docs changes; the separate Inventory tests step runs node --test scripts/inventory/*.test.mjs even for docs-only changes. No remote run or branch protection was observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Product test conditional on non-docs scope; both steps require !cancelled(). No remote run or branch protection observed."
  },
  {
    "state": "verified",
    "behavior": "The scoped existing Vue product suite passed locally; accordion parts are exercised by the accordion suite.",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/accordion/ src/tabs/ src/stepper/ src/steps/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest 2.1.9: 5 files passed, 98 tests passed (accordion 9, tabs 17, stepper 34, steps 16, steps-gaps 22).",
    "limitations": "Local jsdom unit tests only; no browser, accessibility, visual, published-package or remote CI verification.",
    "run": "docs/inventory/vue-disclosure-steps/product-run.json"
  }
]
```
