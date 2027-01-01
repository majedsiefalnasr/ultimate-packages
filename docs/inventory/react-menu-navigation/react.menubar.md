# React UMenubar

ID: react.menubar

Framework: react; availability: public

## Authored interpretation

Horizontal command bar with recursive positioned submenus.

## Framework surface

UMenubar forwards an HTMLElement ref to nav; UMenubarProps: model defaults [], ariaLabel, onItemSelect({originalEvent,item}), className. UMenuItem is a type-only dependency, not UMenu composition. UMenubarSub and UMenubarSubProps are source-only, not barrel exports. Props: items, root, cx(key,params?), onItemSelect. Each recursive level stores openItem and focusFirstOnOpen; pointer hover opens groups, click toggles groups or calls command then onItemSelect for leaves. Root ArrowRight/Left and submenu ArrowDown/Up wrap enabled siblings; Enter/Space opens groups and an effect focuses the first child; Escape closes the innermost open level and refocuses its trigger. A direct-child ITEM_LINK_SELECTOR limits event ownership; list-level handlers receive bubbling descendants. Separators precede visible filtering. Nested lists always mount and CSS display/open selectors control visibility; enabled anchors each have tabIndex=0. Roles menubar/menu/menuitem and aria-haspopup/expanded/disabled are present; no Portal, outside-click dismissal or global Escape hook. menubarStyleModule is the owned source-only StyleModule adapter (css and classes), not a public package export. Each family uses useComponentBase from react-core/base, whose implementation calls useComponentStyle from react-core/styling. No separate base class, props factory, directive, context/provider or exported hook exists under this family root. Root @ultimate/react and secondary @ultimate/react/menubar expose the same named barrel surface; manifest paths declare dist artifacts, not proof of a published/installable package. Aura registers menubar; its preset key matches componentName "menubar"; registration is not rendered theme verification. No family implementation imports @ultimate/uix-styles, @ultimate/uix-utils or @ultimate/uix-motion. Metadata: MENUBAR_METADATA.

## Public exports

@ultimate/react#UMenubar
@ultimate/react/menubar#UMenubar
@ultimate/react#UMenubarProps
@ultimate/react/menubar#UMenubarProps

## Owned source and evidence

packages/react/src/menubar/index.ts
packages/react/src/menubar/menubar-style.ts
packages/react/src/menubar/menubar-sub.tsx
packages/react/src/menubar/menubar.tsx

```text
packages/react/src/menubar/index.ts: export { UMenubar } from "./menubar";
packages/react/src/menubar/menubar.tsx: componentName: "menubar"
packages/react/src/menubar/menubar-style.ts: export const menubarStyleModule: StyleModule = { css, classes };
packages/react/src/index.ts: export * from "./menubar";
packages/react/package.json: "./menubar": {
packages/themes/src/presets/aura/index.ts:     menubar,
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
packages/react/src/menubar/menubar-sub.tsx: export interface UMenubarSubProps {
packages/react/src/menubar/menubar-sub.tsx: export const UMenubarSub: React.FC<UMenubarSubProps> = ({ items, root, cx, onItemSelect }) => {
packages/react/src/menubar/menubar.tsx: export interface UMenubarProps {
packages/react/src/menubar/menubar.tsx: export const UMenubar = React.forwardRef<HTMLElement, UMenubarProps>(function UMenubar(
packages/react/src/menubar/menubar-sub.tsx: const forwardKey = root ? "ArrowRight" : "ArrowDown";
packages/react/src/menubar/menubar-sub.tsx: role={root ? "menubar" : "menu"}
.github/workflows/ci.yml: run: pnpm run test
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
```

## Relationships

package.ultimate.react.menubar → [react.menubar](react.menubar.md) (reconciled family alias)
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
