# Style sheet and component style hook

ID: reactcore.styling

Framework: react; availability: public

## Authored interpretation

SSR-guarded style sheet instance and a hook that registers theme variables, hidden-accessible, box-model, shared base and component CSS on mount.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports reactCoreStyleSheet and useComponentStyle. The sheet creates style elements in document.head and returns undefined when document is unavailable. useComponentStyle registers once on mount and adds component css only if the sheet has no entry for the name. Registered variable and component css are rewritten in place after Theme.setTheme, setPreset and setOptions. useComponentStyle(name, module, unstyled = false, additionalPresetKeys = []) registers only the hidden-accessible rule while unstyled and registers the rest when unstyled turns false. Each additional preset key registers only its theme variables, never structural css, as vue-core's registerComponentStyle does (ticket #207, ADR-051, ADR-067 (b), ADR-105). With cssLayer on, the layer-order statement is placed first in document.head (ticket #173, F6). A styled instance also registers the shared @ultimate/uix-styles base module once per sheet through registerSharedBase, under the key u-base (ticket #176, F10, ADR-081); an unstyled instance does not.

## Public exports

@ultimate/react-core#reactCoreStyleSheet
@ultimate/react-core#useComponentStyle

## Owned source and evidence

packages/react-core/src/styling/index.ts
packages/react-core/src/styling/react-style-sheet.ts
packages/react-core/src/styling/use-component-style.ts

```text
packages/react-core/src/styling/react-style-sheet.ts: export const reactCoreStyleSheet = new ReactStyleSheet();
packages/react-core/src/styling/use-component-style.ts: export function useComponentStyle(
packages/react-core/src/styling/use-component-style.ts: additionalPresetKeys: readonly string[] = []
```

## Relationships

reactcore.hooks
package.ultimate.uix-styled.stylesheet (pending cross-batch)
package.ultimate.uix-styled.helpers (pending cross-batch)
package.ultimate.uix-utils.dom (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Style sheet and component style hook is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react-core vitest run; docs-only changes skip product tests. Inventory tests run in a separate ci.yml step (node --test scripts/inventory/*.test.mjs). Workflow configuration only, not observed remote CI.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "behavior": "The @ultimate/react-core Vitest suite passed (22 test files, 123 tests). This is the aggregate result for the package.",
    "command": "pnpm --filter @ultimate/react-core exec vitest run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 22 passed (22)\nTests 123 passed (123)",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-core/product-run.json"
  }
]
```
