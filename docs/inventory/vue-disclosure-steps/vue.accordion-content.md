# Vue UAccordionContent

ID: vue.accordion-content

Framework: vue; availability: public

## Authored interpretation

Compound disclosure content region.

## Framework surface

UAccordionContent injects accordion and panel. createBaseAccordionContent declares no additional props and shares accordionStyleModule. Its default slot renders in a role=region with v-show: inactive content remains mounted. Factories return Options API components extending createBaseComponent, which registers component styles on mount. No Prime parity judgment is implied. No direct UIX style-module import exists for this scoped family. Metadata: ACCORDION_CONTENT_METADATA. The region does not set aria-labelledby or forward consumer attributes.

## Public exports

@ultimate/vue#UAccordionContent
@ultimate/vue/accordion-content#UAccordionContent
@ultimate/vue#createBaseAccordionContent
@ultimate/vue/accordion-content#createBaseAccordionContent

## Owned source and evidence

packages/vue/src/accordion-content/AccordionContent.vue
packages/vue/src/accordion-content/BaseAccordionContent.ts
packages/vue/src/accordion-content/index.ts

```text
packages/vue/src/accordion-content/index.ts: UAccordionContent
packages/vue/src/accordion-content/AccordionContent.vue: v-show=
packages/vue/src/index.ts: export * from "./accordion-content";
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
vue.accordion
package.ultimate.component-metadata.records (pending cross-batch)
vue.accordion-panel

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
