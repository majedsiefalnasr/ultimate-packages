# Vue media and containers inventory (#139)

This scope documents carousel, galleria, image, image-compare, card, panel, fieldset, splitter, divider and scroll-panel at source revision `f3918c3b79710309009e0d41bd13a1939765031d`. Read the [generated index](index.md), [validation](validation.md) and [captured product run](product-run.json).

## Scope and maintenance

The authored input is `scripts/inventory/vue-media-containers.json`; edit it rather than generated detail pages. Ten records attribute 41 runtime, base, internal and style files. Thirty-two supporting spec, story and API files are explicitly excluded from runtime accounting, for 73 tracked scoped files total. Galleria's internal `UGalleriaContent` belongs to its family record. All ten components and all ten `createBase*` factories are barrel-exported at both root and family subpath: 40 entry-qualified exports. Source-exported style modules and carousel style parameter interfaces are described but are not consumer barrel exports. No `SplitterPanel` composition component is declared.

Each family extends its local base factory and `createBaseComponent` from `@ultimate/vue-core`, uses a local style module and has an Aura preset registration. ImageCompare, Splitter, Divider and ScrollPanel import shared structural CSS through their local style adapters. ImageCompare also imports $dt and ThemeService from uix-styled (#145); Splitter imports isRTL from uix-utils (#143). Each family has a component-metadata record. External foundations remain owned by #150, presets by #151, the escape utility by #144 and the panel's button dependency by #109. Relationships describe source usage, not external-ticket completion or publication.

## Executed verification

The command and summary are in [product-run.json](product-run.json). Node 24.15.0 and Vitest 2.1.9 passed 12 scoped files and 123 tests, using trailing-slash family filters.

```sh
NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/card/ src/carousel/ src/divider/ src/fieldset/ src/galleria/ src/image-compare/ src/image/ src/panel/ src/scroll-panel/ src/splitter/ --maxWorkers=1 --no-file-parallelism
```

A single local run on Node 24.15.0 with the repository default Vitest config and Vitest 2.1.9; existing workspace package dist outputs (newer than every non-spec source file) were used, not rebuilt for this run. CSS processing, visuals and browser layout are not verified; not a remote CI run. The conditional non-docs CI Test step calls root `pnpm run test`, which includes the Vue tests. The scoped inventory Node tests run in the separate CI step 'Inventory tests' (node --test scripts/inventory/\*.test.mjs, if !cancelled()), not through test:scripts. This is workflow configuration evidence. No remote run or branch protection was observed.

Run the scoped inventory checks with:

```sh
node --test scripts/inventory/vue-media-containers.test.mjs
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/vue-media-containers.json
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/vue-media-containers.json --out docs/inventory/vue-media-containers
```

The scoped test accounts for every tracked file, checks manifest/root/build entries, interprets source-exported declarations and SFC names, rejects mutated coverage/exports/references/ownership and compares deterministic generated views. Anchor presence cannot establish semantic accuracy; source interpretation remains reviewed prose.

## Notable source observations

Carousel and Galleria autoplay wrap regardless of `circular`; indicator or thumbnail navigation leaves autoplay running while previous/next navigation stops it. Galleria initializes its internal index from `activeIndex` without watching later prop changes and starts autoplay without watching interval changes. Its local Escape handler is confined to the item viewport. Image resets zoom/rotation when the preview closes; the preview image does not bind the thumbnail's alt prop. ImageCompare starts at 50% and updates a prefix-aware reveal value during input and theme changes; shared CSS mirrors clipping in RTL.

Card has named content slots without a default slot and forwards passthrough attributes. Panel's region label refers to an id assigned only to the string header span, while Fieldset's label id is assigned only to its toggle button. Splitter reinitializes when configured sizes change, reads saved state on mount, and exposes resize and nested-panel passthrough context. Its resetState() re-reads storage; non-resize keyup still emits resizeend. ScrollPanel binds contentId to its content div and exposes scrollTop(value) and refresh(). Its keyboard timer is a single 40ms timeout; unmount during drag can leave the body grabbed marker. Divider declares layout, type and align, and exposes root/content passthrough.

These observations describe current source. Browser and accessibility behavior were not measured, and Prime references remain neutral provenance context.
