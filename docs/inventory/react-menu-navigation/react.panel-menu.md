# React UPanelMenu

ID: react.panel-menu

Framework: react; availability: public

## Authored interpretation

Recursive expand-in-place accordion navigation.

## Framework surface

UPanelMenu forwards HTMLDivElement; UPanelMenuProps: model defaults [], multiple=false, onItemSelect({originalEvent,item}), className. UPanelMenuList and UPanelMenuListProps are source-only, not barrel exports. Props: items, expandedItems: Set<UMenuItem>, multiple, cx(key,params?), onToggle(item,siblings), onItemSelect. Root replaces an identity-keyed Set<UMenuItem>; single mode removes sibling entries before adding the current item, not all descendants. Recursive lists share expandedItems and callbacks; multiple is threaded through but exclusivity is implemented at root. Groups toggle without leaf callbacks; leaves call command then onItemSelect. ArrowDown/Up wraps visible enabled siblings; Enter/Space toggles groups without moving focus; no Escape handler. Lists have role tree and items treeitem with aria-expanded; nested lists mount only when expanded. Source observation: every list including the root uses u-panelmenu-submenu whose local CSS is display: none; only an expanded parent item selector displays a child list. No rendered visibility success is claimed or repaired. panelMenuStyleModule is the owned source-only StyleModule adapter (css and classes), not a public package export. Each family uses useComponentBase from react-core/base, whose implementation calls useComponentStyle from react-core/styling. No separate base class, props factory, directive, context/provider or exported hook exists under this family root. Root @ultimate/react and secondary @ultimate/react/panel-menu expose the same named barrel surface; manifest paths declare dist artifacts, not proof of a published/installable package. Aura registers panelmenu: panelMenu; its preset key differs from componentName "panel-menu"; registration is not rendered theme verification. No family implementation imports @ultimate/uix-styles, @ultimate/uix-utils or @ultimate/uix-motion. Metadata: PANEL_MENU_METADATA.

## Public exports

@ultimate/react#UPanelMenu
@ultimate/react/panel-menu#UPanelMenu
@ultimate/react#UPanelMenuProps
@ultimate/react/panel-menu#UPanelMenuProps

## Owned source and evidence

packages/react/src/panel-menu/index.ts
packages/react/src/panel-menu/panel-menu-list.tsx
packages/react/src/panel-menu/panel-menu-style.ts
packages/react/src/panel-menu/panel-menu.tsx

```text
packages/react/src/panel-menu/index.ts: export { UPanelMenu } from "./panel-menu";
packages/react/src/panel-menu/panel-menu.tsx: componentName: "panel-menu"
packages/react/src/panel-menu/panel-menu-style.ts: export const panelMenuStyleModule: StyleModule = { css, classes };
packages/react/src/index.ts: export * from "./panel-menu";
packages/react/package.json: "./panel-menu": {
packages/themes/src/presets/aura/index.ts:     panelmenu: panelMenu,
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
packages/react/src/panel-menu/panel-menu-list.tsx: export interface UPanelMenuListProps {
packages/react/src/panel-menu/panel-menu-list.tsx: export const UPanelMenuList: React.FC<UPanelMenuListProps> = ({
packages/react/src/panel-menu/panel-menu.tsx: export interface UPanelMenuProps {
packages/react/src/panel-menu/panel-menu.tsx: export const UPanelMenu = React.forwardRef<HTMLDivElement, UPanelMenuProps>(function UPanelMenu(
packages/react/src/panel-menu/panel-menu.tsx: const [expandedItems, setExpandedItems] = React.useState<Set<UMenuItem>>(new Set());
packages/react/src/panel-menu/panel-menu-list.tsx: <ul ref={listRef} className={cx("submenu")} role="tree" onKeyDown={onKeyDown}>
packages/react/src/panel-menu/panel-menu-style.ts: .u-panelmenu-submenu { margin: 0; padding-left: 1.25rem; list-style: none; display: none; }
.github/workflows/ci.yml: run: pnpm run test
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
```

## Relationships

package.ultimate.react.panel-menu → [react.panel-menu](react.panel-menu.md) (reconciled family alias)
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
