# Style sheet and component style registration

ID: vuecore.styling

Framework: vue; availability: public

## Authored interpretation

SSR-guarded style sheet instance and a function that registers theme variables, hidden-accessible, icon spin, box-model, shared base and component CSS.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports vueCoreStyleSheet and registerComponentStyle(componentName, styleModule, additionalPresetKeys?). Style elements are created in document.head with a data-u-style attribute and return undefined without a document. Registered variable and component css are rewritten in place after Theme.setTheme, setPreset and setOptions. vue-style-sheet.ts also declares registerBaseStyle, a source-only helper that registers the base rules for an unstyled instance. With cssLayer on, the layer-order statement is placed first in document.head (ticket #173, F6). A styled instance also registers the shared @ultimate/uix-styles base module once per sheet through registerSharedBase, under the key u-base (ticket #176, F10, ADR-081); an unstyled instance does not.

## Public exports

@ultimate/vue-core#vueCoreStyleSheet
@ultimate/vue-core#registerComponentStyle

## Owned source and evidence

packages/vue-core/src/styling/index.ts
packages/vue-core/src/styling/vue-style-sheet.ts

```text
packages/vue-core/src/styling/vue-style-sheet.ts: export const vueCoreStyleSheet = new VueStyleSheet();
packages/vue-core/src/styling/vue-style-sheet.ts: export function registerComponentStyle(
```

## Relationships

package.ultimate.uix-styled.stylesheet (pending cross-batch)
package.ultimate.uix-styled.helpers (pending cross-batch)
package.ultimate.uix-utils.dom (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Style sheet and component style registration is present; this record describes the current source without asserting framework parity."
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
