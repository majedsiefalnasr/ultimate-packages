# React UTieredMenu

ID: react.tiered-menu

Framework: react; availability: public

## Authored interpretation

Vertical recursive menu, inline or imperatively toggled popup.

## Framework surface

UTieredMenu forwards UTieredMenuHandle with toggle(), show(), hide(). UTieredMenuProps: model defaults [], popup=false, onItemSelect({originalEvent,item}), onShow, onHide, className. Visibility initializes !popup; show/hide invoke callbacks inside guarded state updaters. Popup hidden returns null; document keydown Escape is registered only while popup and visible. Leaf selection calls onItemSelect then hides popup. UTieredMenuSub and UTieredMenuSubProps are source-only, not barrel exports: items, root, cx(key,params?), onItemSelect. Each recursive level tracks openItem; ArrowDown/Up wraps enabled siblings at every depth, ArrowRight/Enter/Space opens and defers first-child focus, Escape closes/refocuses the innermost group via bubbling. Hover opens; groups toggle on click; leaves run command then selection callback. Separators precede visible filtering. All enabled anchors have tabIndex=0; menu/menuitem roles and aria-haspopup/expanded/disabled are present. No Portal, target positioning, z-index hook or outside-click listener; popup local CSS stays at top/left -9999px. Nested menus always mount with CSS controlling display. tieredMenuStyleModule is the owned source-only StyleModule adapter (css and classes), not a public package export. Each family uses useComponentBase from react-core/base, whose implementation calls useComponentStyle from react-core/styling. No separate base class, props factory, directive, context/provider or exported hook exists under this family root. Root @ultimate/react and secondary @ultimate/react/tiered-menu expose the same named barrel surface; manifest paths declare dist artifacts, not proof of a published/installable package. Aura registers tieredmenu: tieredMenu; its preset key differs from componentName "tiered-menu"; registration is not rendered theme verification. No family implementation imports @ultimate/uix-styles, @ultimate/uix-utils or @ultimate/uix-motion. Metadata: TIERED_MENU_METADATA.

## Public exports

@ultimate/react#UTieredMenu
@ultimate/react/tiered-menu#UTieredMenu
@ultimate/react#UTieredMenuProps
@ultimate/react/tiered-menu#UTieredMenuProps
@ultimate/react#UTieredMenuHandle
@ultimate/react/tiered-menu#UTieredMenuHandle

## Owned source and evidence

packages/react/src/tiered-menu/index.ts
packages/react/src/tiered-menu/tiered-menu-style.ts
packages/react/src/tiered-menu/tiered-menu-sub.tsx
packages/react/src/tiered-menu/tiered-menu.tsx

```text
packages/react/src/tiered-menu/index.ts: export { UTieredMenu } from "./tiered-menu";
packages/react/src/tiered-menu/tiered-menu.tsx: componentName: "tiered-menu"
packages/react/src/tiered-menu/tiered-menu-style.ts: export const tieredMenuStyleModule: StyleModule = { css, classes };
packages/react/src/index.ts: export * from "./tiered-menu";
packages/react/package.json: "./tiered-menu": {
packages/themes/src/presets/aura/index.ts:     tieredmenu: tieredMenu,
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
packages/react/src/tiered-menu/tiered-menu-sub.tsx: export interface UTieredMenuSubProps {
packages/react/src/tiered-menu/tiered-menu-sub.tsx: export const UTieredMenuSub: React.FC<UTieredMenuSubProps> = ({
packages/react/src/tiered-menu/tiered-menu.tsx: export interface UTieredMenuProps {
packages/react/src/tiered-menu/tiered-menu.tsx: export interface UTieredMenuHandle {
packages/react/src/tiered-menu/tiered-menu.tsx: export const UTieredMenu = React.forwardRef<UTieredMenuHandle, UTieredMenuProps>(
packages/react/src/tiered-menu/tiered-menu.tsx: document.addEventListener("keydown", onEscape);
packages/react/src/tiered-menu/tiered-menu-style.ts: .u-tieredmenu-overlay { position: absolute; top: -9999px; left: -9999px; }
.github/workflows/ci.yml: run: pnpm run test
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
```

## Relationships

package.ultimate.react.tiered-menu → [react.tiered-menu](react.tiered-menu.md) (reconciled family alias)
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
