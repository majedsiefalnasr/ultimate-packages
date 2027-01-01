# React UBreadcrumb

ID: react.breadcrumb

Framework: react; availability: public

## Authored interpretation

Ordered breadcrumb navigation trail with an optional home item, item templates and passthrough.

## Framework surface

UBreadcrumb forwards UBreadcrumbHandle (getElement(), returning the root nav), not the element itself. UBreadcrumbProps extends React.HTMLAttributes<HTMLElement> without onClick and children, so id, style, data-* and other rest attributes reach nav; it adds model (defaults []), home, homeAriaLabel, separatorIcon, onItemClick({originalEvent,item}), className, unstyled, pt and ptOptions. UBreadcrumbItem extends UMenuItem (type-only reuse; UBreadcrumb does not compose UMenu) with target, className, style and template(item, options); UBreadcrumbTemplateOptions is onClick, className, labelClassName and element, and a template replaces the default anchor. UBreadcrumbItem, UBreadcrumbHandle and UBreadcrumbTemplateOptions are exported by breadcrumb.tsx only: index.ts and therefore both package entries export just UBreadcrumb and UBreadcrumbProps. Entries with visible: false, including home, are omitted. The nav renders ol > li items with li role="separator" between them; the glyph is separatorIcon or "›" inside an aria-hidden span. String icons become a class on an icon span; other icons are its children. Anchors use href url or "#"; item disabled sets aria-disabled and tabIndex=-1 and its li carries data-u-disabled, which the local disabled CSS selects. Disabled clicks prevent default; enabled clicks call item.command then onItemClick and suppress navigation and propagation without a url. isCurrent is a non-exported component-local helper comparing url with window.location.pathname under an SSR guard; aria-current="page" is set on any anchor whose url matches, including the home link (the source comment instead says the last item and home). pt sections root, menu, home, menuitem, action, icon, label, separator and separatorIcon are resolved with createPassThrough from the instance pt/ptOptions and merged with useMergeProps; unstyled drops the component classes. No exported hook, factory, provider or directive is declared. breadcrumbStyleModule is the owned source-only StyleModule adapter (css and classes), not a public package export. Each family uses useComponentBase from react-core/base, whose implementation calls useComponentStyle from react-core/styling. No separate base class, props factory, directive, context/provider or exported hook exists under this family root. Root @ultimate/react and secondary @ultimate/react/breadcrumb expose the same named barrel surface; manifest paths declare dist artifacts, not proof of a published/installable package. Aura registers breadcrumb; its preset key matches componentName "breadcrumb"; registration is not rendered theme verification. No family implementation imports @ultimate/uix-styles, @ultimate/uix-utils or @ultimate/uix-motion. Metadata: BREADCRUMB_METADATA.

## Public exports

@ultimate/react#UBreadcrumb
@ultimate/react/breadcrumb#UBreadcrumb
@ultimate/react#UBreadcrumbProps
@ultimate/react/breadcrumb#UBreadcrumbProps

## Owned source and evidence

packages/react/src/breadcrumb/breadcrumb-style.ts
packages/react/src/breadcrumb/breadcrumb.tsx
packages/react/src/breadcrumb/index.ts

```text
packages/react/src/breadcrumb/index.ts: export { UBreadcrumb } from "./breadcrumb";
packages/react/src/breadcrumb/breadcrumb.tsx: componentName: "breadcrumb"
packages/react/src/breadcrumb/breadcrumb-style.ts: export const breadcrumbStyleModule: StyleModule = { css, classes };
packages/react/src/index.ts: export * from "./breadcrumb";
packages/react/package.json: "./breadcrumb": {
packages/themes/src/presets/aura/index.ts:     breadcrumb,
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
packages/react/src/breadcrumb/breadcrumb.tsx: export interface UBreadcrumbProps extends Omit<
packages/react/src/breadcrumb/breadcrumb.tsx: export const UBreadcrumb = React.forwardRef<UBreadcrumbHandle, UBreadcrumbProps>(
packages/react/src/breadcrumb/breadcrumb.tsx: "aria-current": isCurrent(item.url),
packages/react/src/breadcrumb/breadcrumb.tsx: "aria-label": isHome ? homeAriaLabel : undefined,
.github/workflows/ci.yml: run: pnpm run test
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
packages/react/src/breadcrumb/breadcrumb.tsx: export interface UBreadcrumbHandle {
packages/react/src/breadcrumb/breadcrumb.tsx: const { ptm } = createPassThrough("breadcrumb", { props: { pt, ptOptions } });
packages/react/src/breadcrumb/breadcrumb.tsx: {separatorIcon ?? "›"}
packages/react/src/breadcrumb/index.ts: export type { UBreadcrumbProps } from "./breadcrumb";
```

## Relationships

package.ultimate.react.breadcrumb → [react.breadcrumb](react.breadcrumb.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.react-core.hooks (pending cross-batch)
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
