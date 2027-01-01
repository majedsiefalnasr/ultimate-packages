# React UDock

ID: react.dock

Framework: react; availability: public

## Authored interpretation

Positioned icon command dock with hover magnification.

## Framework surface

UDock forwards HTMLDivElement. UDockProps: model defaults [], position defaults bottom (top/left/right also allowed), ariaLabel, onItemSelect({originalEvent,item}), className. UMenuItem is reused as a type only. Hidden items are omitted; disabled clicks prevent default; enabled selection calls onItemSelect before item.command and prevents navigation without url. Icons are joined into className strings rather than rendered as ReactNode children. hoveredIndex drives active class/data-u-active; local CSS scale(1.5) supplies magnification and position classes orient the list. ArrowRight/Left applies horizontally, ArrowDown/Up vertically; Home/End jumps to enabled edges, movement wraps enabled visible entries. Anchors have role menuitem and aria-label/disabled but no disabled tabIndex override; list role menu has ariaLabel. Local CSS disabled selectors require data-u-disabled on li, but the renderer sets no such attribute on li; it emits aria-disabled on anchors. No Portal, imperative API or custom hook declaration. dockStyleModule is the owned source-only StyleModule adapter (css and classes), not a public package export. Each family uses useComponentBase from react-core/base, whose implementation calls useComponentStyle from react-core/styling. No separate base class, props factory, directive, context/provider or exported hook exists under this family root. Root @ultimate/react and secondary @ultimate/react/dock expose the same named barrel surface; manifest paths declare dist artifacts, not proof of a published/installable package. Aura registers dock; its preset key matches componentName "dock"; registration is not rendered theme verification. No family implementation imports @ultimate/uix-styles, @ultimate/uix-utils or @ultimate/uix-motion. Metadata: DOCK_METADATA.

## Public exports

@ultimate/react#UDock
@ultimate/react/dock#UDock
@ultimate/react#UDockProps
@ultimate/react/dock#UDockProps

## Owned source and evidence

packages/react/src/dock/dock-style.ts
packages/react/src/dock/dock.tsx
packages/react/src/dock/index.ts

```text
packages/react/src/dock/index.ts: export { UDock } from "./dock";
packages/react/src/dock/dock.tsx: componentName: "dock"
packages/react/src/dock/dock-style.ts: export const dockStyleModule: StyleModule = { css, classes };
packages/react/src/index.ts: export * from "./dock";
packages/react/package.json: "./dock": {
packages/themes/src/presets/aura/index.ts:     dock,
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
packages/react/src/dock/dock.tsx: export interface UDockProps {
packages/react/src/dock/dock.tsx: export const UDock = React.forwardRef<HTMLDivElement, UDockProps>(function UDock(
packages/react/src/dock/dock.tsx: case "Home":
packages/react/src/dock/dock-style.ts: .u-dock-item-link:hover, .u-dock-item-link[data-u-active="true"] { transform: scale(1.5); }
.github/workflows/ci.yml: run: pnpm run test
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
```

## Relationships

package.ultimate.react.dock → [react.dock](react.dock.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
react.menu
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Inspected component, types, owned composition and local style sources exist. Source interpretation and supporting spec presence are not passing runtime verification."
  },
  {
    "state": "verified",
    "behavior": "The existing React product specifications for this scope's nine families passed in one recorded run.",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/react exec vitest run src/menu/ src/context-menu/ src/breadcrumb/ src/mega-menu/ src/menubar/ src/panel-menu/ src/tiered-menu/ src/dock/ src/speed-dial/ --maxWorkers=1 --no-file-parallelism",
    "outcome": "passed",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "run": "docs/inventory/react-menu-navigation/product-run.json",
    "output": "Vitest 2.1.9, Node v24.15.0, pnpm 9.6.0: 10 test files passed, 142 tests passed (menu 15, context-menu 7, breadcrumb 9, breadcrumb-gaps 12, mega-menu 18, menubar 17, panel-menu 20, tiered-menu 17, dock 14, speed-dial 13).",
    "limitations": "Local jsdom unit tests only, run in a checkout at 9829478e whose packages/*/src are identical to the scoped revision. Workspace dependencies resolved through existing dist builds, which this run did not rebuild. No build, typecheck, browser, visual, Storybook or remote CI run; passing tests do not cover the source observations in this record."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react vitest run. A separate CI Inventory tests step runs node --test scripts/inventory/*.test.mjs. Workflow configuration only, not an observed successful CI execution or branch-protection claim.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "The Test step is conditional on scope != docs and !cancelled(), the Inventory tests step on !cancelled(); upstream dependencies may prevent execution. No remote CI observed."
  }
]
```
