# React UCard

ID: react.card

Framework: react; availability: public

## Authored interpretation

Group content into optional header, title, subtitle and footer regions around body content.

## Framework surface

UCard is React.forwardRef<HTMLDivElement, UCardProps>. UCardProps extends React.HTMLAttributes<HTMLDivElement> without title and children, and declares header, title, subTitle and footer as UCardRegion (a React.ReactNode, or a function that receives the card props and returns one), children as React.ReactNode, className, unstyled, pt and ptOptions. The ref targets the outer div, which also receives the remaining attributes such as id, style, `aria-*`, `data-*` and event handlers. Header is outside body; title, subtitle, content and footer render inside body. Each optional region uses a truthiness condition, so numeric zero does not produce that region wrapper; children={0}, or a region function returning 0, still renders a bare 0 text node. There are no exported Card region components or factories. cardStyleModule is a source-only local {css, classes} object consumed by useComponentBase with componentName card; it is exported from the style file but not the family barrel. Each family barrel explicitly exports the component and public types; root and family subpath expose the same named surface. Declared dist paths do not establish publication. Aura preset registration does not prove rendered appearance. Prime references in source are neutral provenance context. pt sections root, header, body, title, subTitle, content and footer are resolved by createPassThrough from @ultimate/react-core and merged into each element through useMergeProps. The local style module's css reads the Aura card tokens and makes a header image full width. No family @ultimate/uix-styles entry exists in this revision. Metadata: CARD_METADATA.

## Public exports

@ultimate/react#UCard
@ultimate/react/card#UCard
@ultimate/react#UCardProps
@ultimate/react/card#UCardProps
@ultimate/react#UCardRegion
@ultimate/react/card#UCardRegion

## Owned source and evidence

packages/react/src/card/card-style.ts
packages/react/src/card/card.tsx
packages/react/src/card/index.ts

```text
packages/react/src/card/index.ts: export { UCard } from "./card";
packages/react/src/card/card.tsx: componentName: "card"
packages/react/src/index.ts: export * from "./card";
packages/react/package.json: "./card": {
packages/react/src/card/card-style.ts: export const cardStyleModule
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
packages/themes/src/presets/aura/index.ts:     card,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/react/src/card/card.tsx: <div {...mergeProps({ className: cx("content") }, ptm("content"))}>{children}</div>
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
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
    "behavior": "Existing scoped React product specifications passed; this family contributed 17 tests to the captured run.",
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
