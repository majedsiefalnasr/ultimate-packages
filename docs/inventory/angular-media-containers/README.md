# Angular media and containers inventory (#137)

This bounded inventory covers carousel, galleria, image, image-compare, card, panel, fieldset, splitter, divider and scroll-panel at evidence revision `f3918c3b79710309009e0d41bd13a1939765031d`. It documents implementation at that revision; it does not judge Prime parity or repair product behavior.

Start with [the generated index](index.md) and [scoped validation](validation.md). Authored records live in `scripts/inventory/angular-media-containers.json`; the shared generator remains unchanged. Regenerate this scope with:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/angular-media-containers.json --out docs/inventory/angular-media-containers
```

## Accounting and consumer availability

Ten family records attribute 30 owned source files (components, public interfaces/directive, barrels and local styles). 32 spec and story files have explicit supporting-file exclusions, giving 62 tracked scoped files with no unaccounted paths. Family folders are workload boundaries: Splitter owns the public `USplitterPanel` template directive and `USplitterResizeEvent`; Carousel and Galleria own their public item-context interfaces, and Carousel owns its page-event interface. The style modules and `CarouselItemListParams` are source-only exports, not consumer barrel exports.

There are 29 entry-qualified exports: 15 through `@ultimate/ng` and 14 through nine secondary entries. `UPanel` is available from the root only: its local barrel is root-reexported, but the manifest has no `./panel` entry. Explicit named barrels are mapped independently for root and secondary entries and checked against the actual manifest/root barrel.

All ten components extend `UBaseComponent` and inherit `dt`, `unstyled`, `pt` and `ptOptions`; only Card, Divider, ImageCompare, Splitter and ScrollPanel apply pass-through sections. Carousel, Galleria, Image, Card, Panel and Fieldset keep CSS locally; ImageCompare, Splitter, Divider and ScrollPanel take CSS from `@ultimate/uix-styles`. Aura registers all ten keys, including `imagecompare` and `scrollpanel`. Pending reconciled relationships point to basecomponent/overlay/focus-trap/icons (#148), theme presets (#151), UUID/escape utilities (#144), and Button (#107); those external owning tickets remain outside this scope.

## Executed verification and CI configuration

[Product run evidence](product-run.json) records one successful bounded run under Node 24.15.0 with `NODE_OPTIONS=--max-old-space-size=1024`, against dependency `dist` artifacts that were already built.

Vitest 4.0.8 passed 12 spec files and 129 tests: Carousel 9, Galleria 21, Image 7, ImageCompare 7, Card 20, Panel 6, Fieldset 7, Splitter 26, Divider 9 and ScrollPanel 17. Warnings were NG8113 for unused imports in two spec files, NG8102 on a `??` operator, and NG0912 for a component-ID collision between `SsrHostComponent` and `HostComponent` in the splitter panel-wrapper spec.

This is local unit execution, not browser, accessibility, visual, Storybook, publication, full-build or remote-CI proof. The configured non-docs CI Test step runs root `pnpm run test`, recursively including Angular tests; this is a configuration-only CI claim. Inventory tests are not part of `test:scripts`; commit 66ad1251, after the evidence revision, adds a separate CI step for them. Branch protection was not observed.

## Notable source observations

Carousel and Galleria start autoplay at initialization and always wrap at the end, including when `circular` is false. Previous/next navigation stops the timer. Galleria reads its aliased `activeIndex` input in the constructor, before bindings apply, so a bound initial index is ignored.

Image reuses `src` for the preview and does not bind `alt` on that preview image. ImageCompare uses prefix-aware reveal values and shared direction-aware CSS in styled mode; unstyled input uses an inline directional polygon.

Panel and Fieldset use an internal collapsed-state override after the first user toggle and remove collapsed body markup with `@if`. A non-toggleable Fieldset's content region references a toggle-button ID that does not exist. Splitter uses template directives, equal initial sizes and pointer/keyboard resize; its destroy callback clears the repeat timer and removes mouse and touch listeners.

ScrollPanel's keyboard timer schedules a single 40 ms timeout per keydown. Its shared focus CSS references `scrollpanel.barfocus.ring.width/offset`, apparently a typo for `scrollpanel.bar.focus.ring.*`. These are source observations, not browser-verified behavior.
