# Vue v-tooltip directive

ID: vue.tooltip

Framework: vue; availability: public

## Authored interpretation

Directive that shows a body-appended tooltip panel for the host element on hover or focus with optional delays, HTML content and auto-hide control.

## Framework surface

v-tooltip is a directive (no component, no plugin install): tooltipDirective is created with createDirective and has mounted, updated and unmounted hooks. Barrel exports: tooltipDirective and type TooltipBindingValue; tooltipStyleModule is not re-exported. The binding is a string or an object with value, disabled, escape, class, fitContent, id, showDelay, hideDelay, autoHide, event, position, pt, ptOptions, unstyled and dt; the .focus, .top, .bottom, .left and .right modifiers set event and position. The panel has role=tooltip, an arrow and a text section and is linked to the host through aria-describedby. Placement uses alignTooltip from uix-utils. Escape on the host hides the panel. escape false assigns innerHTML; otherwise textContent is used. Aura registry key tooltip. tooltip-style.ts is a typed StyleModule over the uix-styles tooltip stylesheet. Metadata: TOOLTIP_METADATA. The dt binding option is applied through createScopedTheme from @ultimate/uix-styled. Binding defaults: escape = true, fitContent = true, autoHide = true, showDelay = 0, hideDelay = 0, event "both" ("focus" with the .focus modifier) and position "right"; the string shorthand sets value, and an option passed as undefined keeps the default. updated rebinds only when the normalized binding changes. Scheduling a show or a hide clears both timers, and showTooltip removes an open panel before creating one. autoHide false keeps the panel while the pointer is over it. The panel takes the arrow and text classes from tooltipStyleModule.classes and adds the u-tooltip-<side> class for the resolved side. No resize or scroll handling.

## Public exports

@ultimate/vue#tooltipDirective
@ultimate/vue/tooltip#tooltipDirective
@ultimate/vue#TooltipBindingValue
@ultimate/vue/tooltip#TooltipBindingValue

## Owned source and evidence

packages/vue/src/tooltip/index.ts
packages/vue/src/tooltip/tooltip-style.ts
packages/vue/src/tooltip/tooltip.ts

```text
packages/vue/src/tooltip/index.ts: export { tooltipDirective }
packages/vue/src/tooltip/tooltip.ts: export const tooltipDirective
packages/vue/src/tooltip/tooltip.ts: autoHide === false
packages/vue/src/tooltip/tooltip-style.ts: export const tooltipStyleModule: StyleModule
packages/vue/src/index.ts: export * from "./tooltip";
packages/vue/package.json: "./tooltip": {
.github/workflows/ci.yml: run: pnpm run test
packages/vue/package.json: "test": "vitest run"
packages/vue/src/tooltip/tooltip.ts: alignTooltip(
```

## Relationships

package.ultimate.vue.tooltip → [vue.tooltip](vue.tooltip.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.vue-core.zindex (pending cross-batch)
package.ultimate.vue-core.directive (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.uix-utils.dom (pending cross-batch)
package.ultimate.uix-utils.uuid (pending cross-batch)
package.ultimate.uix-styles.tooltip (pending cross-batch)
package.ultimate.uix-styled (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The directive, its binding options and local style module exist in source with a colocated spec; source inspection is not a passing test."
  },
  {
    "state": "verified",
    "behavior": "The bounded Vue product specs for the overlay and notification families passed in one local run.",
    "run": "docs/inventory/vue-overlays-notifications/product-run.json",
    "command": "NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/dialog/ src/drawer/ src/popover/ src/confirm-dialog/ src/confirm-popup/ src/dynamic-dialog/ src/tooltip/ src/toast/ src/message/ src/inline-message/ src/block-ui/ --maxWorkers=1 --no-file-parallelism",
    "outcome": "passed",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "output": "Test Files  11 passed (11)\nTests  123 passed (123)",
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
