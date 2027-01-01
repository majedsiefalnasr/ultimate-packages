# Component, editable and input bases

ID: vuecore.base

Framework: vue; availability: public

## Authored interpretation

Options-API factories producing base components: class resolution with style registration, an editable value holder and an input base.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports createBaseComponent, createBaseEditableHolder, createBaseInput and the types ClassValue, StyleModule and BaseComponentOptions. createBaseComponent adds a cx method and registers the style module on mount; createBaseEditableHolder adds modelValue and defaultValue props, update:modelValue and value-change emits, dValue, controlled and filled; createBaseInput(base?) forwards an optional componentName and styleModule to createBaseEditableHolder, so a family gets cx, style registration, unstyled, dt and pt from the base chain (called with no argument it keeps the earlier no-style behavior), and adds size, fluid and variant props and injects pcFluid. createBaseComponent also declares the unstyled and dt props, a computed isUnstyled and a cx that returns undefined while unstyled; dt is written as a scoped variable block on mount, rewritten on change and removed on unmount (ADR-085). createBaseComponent mixes in createPassThroughMixin (passthrough.ts, ADR-077): the pt and ptOptions props, ptm, ptmi, ptmo, the pt:section:attribute attributes and the $parentInstance provide and inject, with an optional hostName in BaseComponentOptions (ADR-079). The global and default pt sources, usePassThrough, pt.hooks, the $attrSelector dataset and the ptmi id fallback are not implemented (ADR-080), The implementation reads ptOptions (including host options) and supports mergeSections and mergeProps in getPassThroughValue; the missing global/default sources limit the available merge inputs. Base rules are registered even when unstyled.

## Public exports

@ultimate/vue-core#createBaseComponent
@ultimate/vue-core#StyleModule
@ultimate/vue-core#ClassValue
@ultimate/vue-core#BaseComponentOptions
@ultimate/vue-core#createBaseEditableHolder
@ultimate/vue-core#createBaseInput
@ultimate/vue-core#createPassThroughMixin
@ultimate/vue-core#getPassThroughValue
@ultimate/vue-core#PassThrough
@ultimate/vue-core#PassThroughAttributes
@ultimate/vue-core#PassThroughContext
@ultimate/vue-core#PassThroughOptions

## Owned source and evidence

packages/vue-core/src/base/index.ts
packages/vue-core/src/base/base-component.ts
packages/vue-core/src/base/base-editable-holder.ts
packages/vue-core/src/base/base-input.ts
packages/vue-core/src/base/passthrough.ts

```text
packages/vue-core/src/base/base-component.ts: export function createBaseComponent(options: BaseComponentOptions) {
packages/vue-core/src/base/base-editable-holder.ts: export function createBaseEditableHolder(
packages/vue-core/src/base/base-input.ts: export function createBaseInput(base?: Partial<BaseComponentOptions>) {
packages/vue-core/src/base/passthrough.ts: export function createPassThroughMixin(
```

## Relationships

vuecore.styling
package.ultimate.uix-utils.classnames (pending cross-batch)
package.ultimate.uix-utils.uuid (pending cross-batch)
package.ultimate.uix-utils.object (pending cross-batch)
package.ultimate.uix-styled.stylesheet (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Component, editable and input bases is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "ci-enforced",
    "behavior": "The documentation-only CI path runs lint and format checks; build, typecheck and product tests are skipped for docs-only changes.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "behavior": "The Vue core package unit tests passed on the local host.",
    "command": "pnpm --filter @ultimate/vue-core exec vitest run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "26 test files passed; 163 tests passed.",
    "limitations": "Vitest/jsdom execution only; jsdom logged CSS stylesheet parse warnings. No browser or installed-package verification.",
    "run": "docs/inventory/vue-core/product-run.json"
  },
  {
    "state": "verified",
    "behavior": "Vue core package typecheck passed on the local host.",
    "command": "pnpm --filter @ultimate/vue-core typecheck",
    "output": "vue-tsc --noEmit; exit code 0.",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "limitations": "Package typecheck only.",
    "run": "docs/inventory/vue-core/typecheck-run.json"
  }
]
```
