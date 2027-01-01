# Vue UOrderList

ID: vue.order-list

Framework: vue; availability: public

## Authored interpretation

Reorderable single list with move up/top/down/bottom controls and multi-selection, built on the Vue listbox SFC.

## Framework surface

UOrderList (public component) and source-only createBaseOrderList (componentName orderlist); source-only orderListStyleModule. Props: modelValue (array), dataKey, metaKeySelection, autoOptionFocus (default true), focusOnHover, responsive (default true), breakpoint (default 960px), striped, scrollHeight (default 14rem), tabindex (default 0), disabled, ariaLabel (default Order list), ariaLabelledby, buttonProps and per-direction moveUp/moveTop/moveDown/moveBottom button props. Emits update:modelValue. Four buttons (data-pc-section moveupbutton, movetopbutton, movedownbutton, movebottombutton; text Move up, Move top, Move down, Move bottom) are disabled when the list is disabled or nothing is selected; selection is internal state. The single list renders inside a section marked sourcelist, and its listbox is labelled with ariaLabel plus source (by default Order list source) unless ariaLabelledby is set. window.matchMedia on breakpoint toggles the u-order-list-narrow class. The list is the Listbox SFC from ../listbox/Listbox.vue in multiple mode (identity owned by #118). It declares no filter and no drag-and-drop. The SFC extends its base factory from the family Base file, which is source-only and not exported from the family barrel; the factory extends createBaseComponent from @ultimate/vue-core. The barrel exposes only the component at the root and at the family subpath, and declared dist paths do not establish publication. The style module is source-only: exported from its style file, not from the family barrel. This family has no @ultimate/uix-styles entry. The Aura preset registration does not prove rendered appearance. Prime references in source are neutral provenance context. Metadata: ORDER_LIST_METADATA.

## Public exports

@ultimate/vue#UOrderList
@ultimate/vue/order-list#UOrderList

## Owned source and evidence

packages/vue/src/order-list/OrderList.vue
packages/vue/src/order-list/BaseOrderList.ts
packages/vue/src/order-list/order-list-style.ts
packages/vue/src/order-list/index.ts

```text
packages/vue/src/order-list/OrderList.vue: name: "UOrderList"
packages/vue/src/order-list/BaseOrderList.ts: createBaseOrderList
packages/vue/src/order-list/order-list-style.ts: export const orderListStyleModule
packages/vue/src/order-list/index.ts: export { default as UOrderList } from "./OrderList.vue";
packages/vue/src/index.ts: export * from "./order-list";
packages/vue/package.json: "./order-list": {
packages/vue/tsup.config.ts: "order-list/index"
packages/themes/src/presets/aura/index.ts: orderlist: orderList,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/vue/src/order-list/OrderList.vue: import Listbox from "../listbox/Listbox.vue";
packages/vue/src/order-list/OrderList.vue: matchMedia
packages/vue/src/order-list/OrderList.vue: update:modelValue
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.vue.listbox (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The SFC, base factory and local style module exist in source; implementation evidence alone is not a passing behavior check."
  },
  {
    "state": "verified",
    "behavior": "Existing scoped Vue product specifications passed: 5 test files and 64 tests (order-list 14).",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/data-view/ src/order-list/ src/organization-chart/ src/pick-list/ src/timeline/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest 2.1.9, Node v24.15.0: Test Files 5 passed (5); Tests 64 passed (64): pick-list 22, order-list 14, organization-chart 12, timeline 10, data-view 6.",
    "limitations": "Local jsdom unit tests with the default Vue package config and already built workspace dependencies; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/vue-collection-presentation/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured conditional non-docs CI Test step runs root pnpm run test, which invokes the Vue test script; this describes workflow configuration, not a successful run or branch protection. The inventory Node tests are run by the separate CI step \"Inventory tests\" (node --test scripts/inventory/*.test.mjs), not by test:scripts, whose glob is provenance-only.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); earlier steps can prevent execution. No remote CI run observed."
  }
]
```
