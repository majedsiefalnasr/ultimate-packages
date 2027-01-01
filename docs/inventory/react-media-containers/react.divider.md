# React UDivider

ID: react.divider

Framework: react; availability: public

## Authored interpretation

Separate sections with a horizontal or vertical rule and optional child content.

## Framework surface

UDivider is React.forwardRef<HTMLDivElement, UDividerProps>. UDividerProps extends React.HTMLAttributes<HTMLDivElement> and declares layout horizontal|vertical (default horizontal), type solid|dashed|dotted (default solid), align left|center|right|top|bottom, children:React.ReactNode, className, unstyled, pt (sections root and content) and ptOptions. The forwarded root div has role separator, aria-orientation=layout and data-p, receives the remaining native attributes, and merges a caller style over the alignment style. Without align, a horizontal divider takes the left class with centered justification and a vertical one is centered. The content div is always rendered, with or without children. The shared @ultimate/uix-styles/divider CSS draws the rule with a border pseudo-element in the selected type; there are no callbacks, base factories or exported label components. dividerStyleModule is a source-only local {css, classes} object consumed by useComponentBase with componentName divider; it is exported from the style file but not the family barrel. Each family barrel explicitly exports the component and public types; root and family subpath expose the same named surface. Declared dist paths do not establish publication. Aura preset registration does not prove rendered appearance. Prime references in source are neutral provenance context. The style module exports dividerRootStyle. Its style module imports @ultimate/uix-styles/divider. Metadata: DIVIDER_METADATA.

## Public exports

@ultimate/react#UDivider
@ultimate/react/divider#UDivider
@ultimate/react#UDividerProps
@ultimate/react/divider#UDividerProps

## Owned source and evidence

packages/react/src/divider/divider-style.ts
packages/react/src/divider/divider.tsx
packages/react/src/divider/index.ts

```text
packages/react/src/divider/index.ts: export { UDivider } from "./divider";
packages/react/src/divider/divider.tsx: componentName: "divider"
packages/react/src/index.ts: export * from "./divider";
packages/react/package.json: "./divider": {
packages/react/src/divider/divider-style.ts: export const dividerStyleModule
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
packages/themes/src/presets/aura/index.ts:     divider,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/react/src/divider/divider.tsx: className: cx("content")
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.divider (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Inspected component, public types, owned composition and local style sources exist. Source interpretation and supporting spec presence are not passing runtime verification."
  },
  {
    "state": "verified",
    "behavior": "Existing scoped React product specifications passed; this family contributed 9 tests to the captured run.",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/react exec vitest run src/carousel/ src/galleria/ src/image/ src/card/ src/panel/ src/fieldset/ src/splitter/ src/divider/ src/scroll-panel/ --config /private/tmp/327-D1-vitest.config.mjs --maxWorkers=1 --no-file-parallelism",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest 2.1.9, Node v24.15.0: Test Files 11 passed (11); Tests 137 passed (137): splitter 40, galleria 22, scroll-panel 18, card 17, carousel 9, divider 9, image 8, fieldset 7, panel 7. Carousel emitted React act(...) warnings.",
    "limitations": "Temporary config /private/tmp/327-D1-vitest.config.mjs was outside tracked files and removed after the run. It set root to packages/react, css.postcss.plugins=[] to bypass host ancestor /Users/majedsiefalnasr/postcss.config.mjs, jsdom, globals:true and the packages/react/vitest.setup.ts setup file. PostCSS plugin processing was not exercised. Workspace dependencies were already built and were not rebuilt for this run. Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-media-containers/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react vitest run. Workflow configuration only, not an observed successful CI execution or branch-protection claim. test:scripts is provenance-only; a separate CI Inventory tests step runs node --test scripts/inventory/*.test.mjs.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); upstream dependencies may prevent execution. No remote CI observed."
  }
]
```
