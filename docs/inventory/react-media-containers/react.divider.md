# React UDivider

ID: react.divider

Framework: react; availability: public

## Authored interpretation

Separate sections with a horizontal or vertical rule and optional child content.

## Framework surface

UDivider is React.forwardRef<HTMLDivElement, UDividerProps>. UDividerProps exposes layout horizontal|vertical (default horizontal), type solid|dashed|dotted, align left|center|right|top|bottom, children:React.ReactNode and className. The forwarded root div has role separator and aria-orientation=layout. A content div renders when children != null, including numeric zero. The shared @ultimate/uix-styles/divider CSS draws the rule with a border pseudo-element in the selected type; there are no callbacks, base factories or exported label components. dividerStyleModule is a source-only local {css, classes} object consumed by useComponentBase with componentName divider; it is exported from the style file but not the family barrel. Each family barrel explicitly exports the component and public types; root and family subpath expose the same named surface. Declared dist paths do not establish publication. Aura preset registration does not prove rendered appearance. Prime references in source are neutral provenance context. Props are explicitly declared; no arbitrary native-attribute spread is implemented. The style module exports dividerRootStyle. Its style module imports @ultimate/uix-styles/divider. Metadata: DIVIDER_METADATA.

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
    "behavior": "Existing scoped React product specifications passed; this family contributed 4 tests to the captured run.",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/react exec vitest run src/carousel/ src/galleria/ src/image/ src/card/ src/panel/ src/fieldset/ src/splitter/ src/divider/ src/scroll-panel/ --config /private/tmp/claude-501/ult-wt/react138-vitest.config.mjs --maxWorkers=1 --no-file-parallelism",
    "revision": "cc6e7ab39f0a963bbfddc0dd6a181dc3c6feffc6",
    "outcome": "passed",
    "output": "Vitest 2.1.9, Node v24.15.0: Test Files 9 passed (9); Tests 75 passed (75): galleria 22, carousel 9, image 8, fieldset 7, panel 7, splitter 7, scroll-panel 6, card 5, divider 4. Carousel emitted React act(...) warnings.",
    "limitations": "Temporary config /private/tmp/claude-501/ult-wt/react138-vitest.config.mjs was outside tracked files and removed after the run. It set css.postcss.plugins=[] to bypass host ancestor /Users/majedsiefalnasr/postcss.config.mjs requiring missing postcss-import, with jsdom, globals:true and the absolute main-checkout vitest.setup.ts path. PostCSS plugin processing was not exercised. Workspace dependencies were already built. Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-media-containers/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react vitest run. Workflow configuration only, not an observed successful CI execution or branch-protection claim. test:scripts is provenance-only and does not include inventory tests.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); upstream dependencies may prevent execution. No remote CI observed."
  }
]
```
