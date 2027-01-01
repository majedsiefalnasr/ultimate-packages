# React media and containers inventory (#138)

## Read and maintain

Start with the [generated index](index.md) and [scoped validation](validation.md). Nine family records account for all 56 scoped files: 27 owned component, barrel and style files, and 29 excluded with reasons (20 specs and stories, and 9 generated API documents). The public surface contains nine components, fourteen interfaces and the UCardRegion type alias, each exposed at both the package root and its family subpath (48 entry-qualified exports). Family names bound the scope rather than determining the product count. Splitter panel configuration and the scroll-panel handle are public interfaces, not additional component exports.

The authored input is `scripts/inventory/react-media-containers.json`. Edit it rather than generated detail pages. The unchanged pilot generator reconciles public barrel exports, source ownership, evidence and relationships. Every family barrel explicitly re-exports its component and types. The `{css, classes}` style modules are source exports and are not exposed by those barrels. Declared distribution paths do not establish publication.

All nine use `useComponentBase` from React core with a family style module, and have Aura preset registrations. Every family here has a component-metadata record, and each record links it. Splitter, divider and scroll-panel import `@ultimate/uix-styles`. Galleria and image compose React core Portal, FocusTrap and UTimesIcon; image also uses the escape registry and display order. Panel composes UButton, owned by #108. External React core (#149) and preset (#151) identities remain with their owning scopes. The button identity is already inventoried by the completed #108 scope (react-actions). These relationships do not assert completion of those scopes. The Aura `imagecompare` preset is present, but there is no React image-compare source family in this revision; no React record is invented for it. Prime references in source are neutral provenance context, without parity judgments.

## Executed inventory verification

Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`. Product sources were not changed. Commands use Node v24.15.0; the worktree already had its dependencies installed and built.

- `node --test scripts/inventory/react-media-containers.test.mjs` checks all scoped files, export counts, public entries, declarations, evidence, ownership aliases, references, run-evidence consistency and deterministic generated views, with negative mutations.
- `node scripts/inventory/pilot.mjs --root . --input scripts/inventory/react-media-containers.json --out docs/inventory/react-media-containers` regenerates scoped views without replacing authored input, this README or captured product evidence.
- Inventory checks do not verify rendered product behavior. No TypeScript source was changed.

## Product execution and CI configuration

The scoped specs ran in the ticket worktree, whose product sources are identical to the revision above, with prebuilt workspace dependencies. A temporary config outside tracked files at `/private/tmp/327-D1-vitest.config.mjs` set `root` to `packages/react`, `css.postcss.plugins=[]`, `test.environment="jsdom"`, `test.globals=true` and the package's `vitest.setup.ts`, and was removed after the run. This bypassed the host ancestor `/Users/majedsiefalnasr/postcss.config.mjs`; PostCSS plugin processing was not exercised.

```sh
NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/react exec vitest run src/carousel/ src/galleria/ src/image/ src/card/ src/panel/ src/fieldset/ src/splitter/ src/divider/ src/scroll-panel/ --config /private/tmp/327-D1-vitest.config.mjs --maxWorkers=1 --no-file-parallelism
```

Vitest 2.1.9 on Node v24.15.0 passed 137 tests across eleven files: splitter 40, galleria 22, scroll-panel 18, card 17, carousel 9, divider 9, image 8, fieldset 7 and panel 7. Carousel emitted repeated React warnings: `Warning: An update to UCarousel inside a test was not wrapped in act(...).` The [captured run](product-run.json) records command, revision, preparation and limitations. Local jsdom specs do not establish browser, accessibility, visual, Storybook, publication or exhaustive behavior.

The configured non-docs CI Test step invokes root `pnpm run test`, recursively including React's `vitest run`, conditional on scope, cancellation and prerequisite steps. A separate Inventory tests step runs `node --test scripts/inventory/*.test.mjs`; `test:scripts` covers provenance tests only. This describes configuration only: no remote run was observed and no branch-protection claim is made.

## Source observations, not repaired

Carousel and galleria autoplay wrap independently of `circular`, while manual navigation consults it. Carousel does not normalize `numVisible` or `numScroll`. Galleria's active-index default makes the callback alone select controlled behavior; its uncontrolled fullscreen state starts closed and no opening control is rendered. Fullscreen galleria uses a local Escape handler, whereas image also uses the global priority registry. Image's preview img omits the base image's alt and error callback; its zoom controls use strict step guards at the stated bounds.

Card uses truthiness to render optional regions, yet `children={0}` still renders a bare `0`; divider always renders its content wrapper. Panel's icon-only toggle has no accessible name. Panel and fieldset conditionally unmount collapsed content and can emit `aria-labelledby` references without the corresponding header element. Splitter uses configured panel content with index keys, re-initializes sizes when the configured sizes change, repeats keyboard resize every 40ms, and runs its resize-end path (storage write and `onResizeEnd`) on every gutter keyup, including after tabbing onto it. Scroll-panel's keyboard timeout performs one delayed step without rescheduling; its computed `contentId` is used by the bars' `aria-controls` but is not assigned to the content element. These are descriptions of current source, not product repairs or parity judgments.
