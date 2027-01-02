# Provenance Record

This file records the exact origin of every Prime-derived source area incorporated into Ultimate Platform. Phase 0 populates baseline-level entries only; component-level entries are added during Phase 1+ migration.

Field template (per Blueprint §6/§8):

```text
Source repository       Source package         Source version
Source commit SHA       Source path             Original license
Copyright holder         Third-party notices     Ultimate destination
Modification status      Modification description  Date incorporated
```

## Manifest classification (ADR-064)

The file-level manifests in `docs/architecture/provenance/*.json` record each production file's lineage. The authoritative contract is [ADR-064](DECISIONS.md#adr-064--provenance-source-class-copy-reference-original-is-evidence-based-modificationstatus-is-a-descriptive-sub-label).

- **Source class (evidence-based).** Each new entry's class is decided by a side-by-side comparison with the checksum-verified pinned upstream archive, and recorded with that evidence in the batch evidence record:
  - **COPY** — upstream wording, statements or structure are retained.
  - **REFERENCE** — only interface facts are shared with a compared upstream counterpart.
  - **ORIGINAL** — no upstream counterpart exists.
- **Ambiguity.** Genuine uncertainty about retained upstream expression is classified COPY, with the compared upstream file cited and the uncertainty stated. Standard APIs, public names or equivalent behavior alone do not establish copying.
- **Theme screening ([ADR-064 clarification](DECISIONS.md#clarification-2026-10-16-theme-comparisons-are-screening-evidence)).** Comparisons with out-of-boundary sources such as PrimeReact theme CSS are screening evidence. A generic value or a published palette or scale constant alone does not establish retained theme expression. A file is held for an ADR-065 decision only on distinctive evidence absent from in-boundary sources: an isolated distinctive value, or three or more retained theme-only declarations that occur together only within one theme family. This applies to new entries only.
- **`modificationStatus` (descriptive sub-label).** New entries use only:

  | Source class | `modificationStatus`                                                                                                       | `originalPath`                                            |
  | ------------ | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
  | COPY         | `unmodified` (identical), `import-path-adapted` (only imports rewritten), `adapted` (any other retained-expression change) | the upstream file                                         |
  | REFERENCE    | `reimplemented-with-reference`                                                                                             | the compared upstream file                                |
  | ORIGINAL     | `authored`                                                                                                                 | `"n/a"` (any Ultimate source is named in the description) |

- **Legacy-only values.** `reference-derived`, `rebranded`, `reconstructed`, `transcribed`, `ultimate-authored` and `re-export` remain on existing entries only. Historical enumerations (`modified`, `refactored`) are not permitted.
- **Existing entries.** These are not reclassified. Their inconsistencies are tracked as GAP-132.

---

## Change disclosures

- ScrollPanel's active structural stylesheet is `packages/uix-styles/src/scrollpanel/index.ts`, combining `@primeuix/styles@2.0.3` and the three pinned framework style sources; Angular, React, and Vue import it. Its root `position: relative` on the bars follows PrimeReact's wrapper/bar layout. The three framework component implementations have new ADR-064 COPY records. React's adapter record cites PrimeReact's style source; existing Angular and Vue G3-B adapter records retain their historical classifications unchanged under ADR-064. Angular and Vue set `data-p-scrollpanel-hidden` and `data-p-scrollpanel-grabbed` as PrimeNG and PrimeVue do, so their `unstyled` rows are complete. The React `unstyled` row is complete as before.
- `packages/ng/src/tag/tag.spec.ts` removes the F15 pilot's broad `data-u-ng-style` cleanup. The hook deleted shared Angular style elements while the per-document registry retained their keys, preventing a later Button spec from reinserting its stylesheet. The spec relies on component destruction to dispose its instance-scoped styles.
- `packages/ng/src/button/button.spec.ts` selects the Button stylesheet by its `data-u-ng-style="button"` registration key. Other component styles can contain `.u-button` selectors, so selector-text lookup could assert against InputGroup CSS when specs share a document.

## PrimeNG

- **Source repository:** https://github.com/primefaces/primeng
- **Source package:** `primeng`
- **Source version:** `21.1.9`
- **Source commit SHA:** `c493b1c6d9f7cdffbe1c4dc195493dd73d733593`
- **Source path:** `packages/primeng` (monorepo subdirectory)
- **Original license:** MIT (community/non-`-lts` section of the dual-license `LICENSE.md`)
- **Copyright holder:** PrimeTek, 2016-2026
- **Third-party notices:** none found upstream (no root-level `NOTICE` file at this tag)
- **Ultimate destination:** `packages/ng`, `packages/ng-core` (Phase 2)
- **Modification status:** incorporated (Phase 2) — foundation tier reimplemented with PrimeNG as design reference, not copied verbatim (Option B); Button/Checkbox/Dialog/Menu/Tooltip and their direct primitive dependencies (Ripple/AutoFocus/Fluid/Badge/Bind) adapted with full Ultimate namespace rename (selectors, class names, CSS classes). Scroller (`packages/primeng/src/scroller/scroller.ts`) also adapted with full Ultimate namespace rename — mixed provenance: direct per-framework adaptation of real upstream Scroller measurement/windowing/lazy-load behavior, plus consumption of the `@ultimate/uix-data` shared `calculateNumItemsInViewport`/`calculateLast` primitives (see that package's own entry below). Paginator (`packages/primeng/src/paginator/paginator.ts`) also adapted with full Ultimate namespace rename — mixed provenance: direct per-framework adaptation of real upstream Paginator state-ownership/page-link-boundary behavior, plus consumption of the `@ultimate/uix-data` shared `getPageCount` primitive (see that package's own entry below), plus the directly-ported `packages/uix-styles/src/paginator/index.ts` style-token file (see `@primeuix/styles` entry below). Remaining ~112 source areas classified but not incorporated — see `docs/architecture/COMPONENT_INVENTORY.md`.
- **Modification description:** see file-level manifests at `docs/architecture/provenance/ng-core.json` and `docs/architecture/provenance/ng.json` for per-file status.
- **Date incorporated:** 2026-08-29

## PrimeVue

- **Source repository:** https://github.com/primefaces/primevue
- **Source package:** `primevue`
- **Source version:** `4.5.5`
- **Source commit SHA:** `66dde6788220fc9e6822342919d1ceb0e3460ece`
- **Source path:** `packages/primevue`, `packages/core`, and, for copied icon SVG path data only, `packages/icons` (monorepo subdirectories; `packages/primevue` and `packages/core` verified during Phase 4's Real-Source Verification Gate; unlike PrimeReact's single `components/lib/` root, PrimeVue's own repo splits foundation-tier source from components/directives)
- **Original license:** MIT
- **Copyright holder:** PrimeTek, 2018-2025
- **Third-party notices:** none found upstream
- **Ultimate destination:** `packages/vue`, `packages/vue-core` (Phase 4)
- **Modification status:** incorporated (Phase 4) — foundation tier reimplemented with PrimeVue as design reference, not copied verbatim (Option B, same posture as ADR-018/024); Button/Checkbox/Dialog/Menu/Tooltip and their direct primitive dependencies (Ripple, Portal, FocusTrap, BaseComponent/BaseDirective/BaseEditableHolder/BaseInput) adapted with full Ultimate namespace rename. Scroller (`packages/primevue/src/virtualscroller/VirtualScroller.vue`) also reimplemented-with-reference with full Ultimate namespace rename — mixed provenance: direct per-framework adaptation of real upstream VirtualScroller measurement/windowing/lazy-load behavior (including its genuine, verified `ResizeObserver` usage), plus consumption of the `@ultimate/uix-data` shared `calculateNumItemsInViewport`/`calculateLast` primitives (see that package's own entry below). Paginator (`packages/primevue/src/paginator/Paginator.vue`) also adapted with full Ultimate namespace rename — mixed provenance: direct per-framework adaptation of real upstream Paginator's internal-with-full-v-model state-ownership behavior, plus consumption of the `@ultimate/uix-data` shared `getPageCount` primitive (see that package's own entry below), plus the directly-ported `packages/uix-styles/src/paginator/index.ts` style-token file (see `@primeuix/styles` entry below). Remaining ~145 source areas classified but not incorporated — see `docs/architecture/COMPONENT_INVENTORY.md` if a Vue-native inventory is added in a later phase (not committed this phase, spec §30).
- **Modification description:** see file-level manifests at `docs/architecture/provenance/vue-core.json` and `docs/architecture/provenance/vue.json` for per-file status.
- **Date incorporated:** 2026-09-01

## PrimeReact

- **Source repository:** https://github.com/primefaces/primereact
- **Source package:** `primereact`
- **Source version:** `10.9.9`
- **Source commit SHA:** `d0f574e39122668292fc7a740f081bae1b93b1e9`
- **Source path:** `components/lib` (library source only — repo root is the Next.js showcase app and must never be treated as library source)
- **Original license:** MIT
- **Copyright holder:** PrimeTek, 2016-2025
- **Third-party notices:** none found upstream
- **Ultimate destination:** `packages/react`, `packages/react-core` (Phase 3)
- **Modification status:** incorporated (Phase 3) — foundation tier reimplemented with PrimeReact as design reference, not copied verbatim (Option B, same posture as Angular's ADR-018); Button/Checkbox/Dialog/Menu/Tooltip adapted with full Ultimate namespace rename (component names, CSS classes). Scroller (`components/lib/virtualscroller/VirtualScroller.js`) also adapted with full Ultimate namespace rename — mixed provenance: direct per-framework adaptation of real upstream VirtualScroller measurement/windowing/lazy-load behavior, plus consumption of the `@ultimate/uix-data` shared `calculateNumItemsInViewport`/`calculateLast` primitives (see that package's own entry below). Paginator (`components/lib/paginator/Paginator.js`) also adapted with full Ultimate namespace rename — mixed provenance: direct per-framework adaptation of real upstream Paginator's fully-controlled, no-uncontrolled-fallback state-ownership behavior, plus consumption of the `@ultimate/uix-data` shared `getPageCount` primitive (see that package's own entry below), plus the directly-ported `packages/uix-styles/src/paginator/index.ts` style-token file (see `@primeuix/styles` entry below). Remaining ~111 source areas not classified this phase — see spec §30 for why a full inventory was deliberately not pre-committed.
- **Modification description:** see file-level manifests at `docs/architecture/provenance/react-core.json` and `docs/architecture/provenance/react.json` for per-file status.
- **Date incorporated:** 2026-08-31
- **Architectural reference only (not incorporated):** PrimeReact `11.1.0` — commercial "PrimeUI License", not MIT. Its `@primereact/{core,headless}` package-split pattern is useful prior art for Ultimate's React package boundaries, but no source is incorporated from it.

## @primeuix/utils

- **Source repository:** https://github.com/primefaces/primeuix
- **Source package:** `@primeuix/utils`
- **Source version:** `0.7.2`
- **Source commit SHA:** none — confirmed provenance gap (repo's `main` branch history stops at `utils@0.6.4`; npm registry `gitHead` is `null` for this release). Pinned instead by npm tarball integrity hash.
- **Tarball shasum:** `0ded7f74bddf191f0e16aea34b593a7fcffa94b5`
- **Tarball integrity:** `sha512-pmEbSfP0Phf9W9RweiM66zXnkn73ZeKyYINElbX3uZ2+stzzaba2svLAl3B1pHVcRw5t43O0VciaGe4ye2EXKw==`
- **Source path:** `packages/utils` (monorepo subdirectory)
- **Original license:** MIT (verified from `LICENSE` file inside the published npm tarball)
- **Copyright holder:** PrimeTek, 2026
- **Third-party notices:** none found upstream
- **Ultimate destination:** `packages/uix-utils` (Phase 1)
- **Modification status:** incorporated (Phase 1) — cross-package `@primeuix/*` import specifiers adapted to `@ultimate/uix-*` via `scripts/provenance/adapt-imports.mjs`; all other source retained verbatim. File-level detail: `docs/architecture/provenance/uix-utils.json`.
- **Modification description:** see file-level manifest at `docs/architecture/provenance/uix-utils.json` for per-file status.
- **Date incorporated:** 2026-08-29

## @primeuix/styled

- **Source repository:** https://github.com/primefaces/primeuix
- **Source package:** `@primeuix/styled`
- **Source version:** `0.7.4`
- **Source commit SHA:** none — confirmed provenance gap (same cause as `@primeuix/utils` above). Pinned instead by npm tarball integrity hash.
- **Tarball shasum:** `d2108a7fad297dea60d549b2c10ed744dc0cbc0e`
- **Tarball integrity:** `sha512-QSO/NpOQg8e9BONWRBx9y8VGMCMYz0J/uKfNJEya/RGEu7ARx0oYW0ugI1N3/KB1AAvyGxzKBzGImbwg0KUiOQ==`
- **Source path:** `packages/styled` (monorepo subdirectory)
- **Original license:** MIT (verified from `LICENSE` file inside the published npm tarball)
- **Copyright holder:** PrimeTek, 2025
- **Third-party notices:** none found upstream
- **Ultimate destination:** `packages/uix-styled` (Phase 1)
- **Modification status:** incorporated (Phase 1) — cross-package `@primeuix/*` import specifiers adapted to `@ultimate/uix-*` via `scripts/provenance/adapt-imports.mjs`; `src/stylesheet/index.ts` later had one obsolete ESLint directive removed during GAP-092 lint repair. Other source changes remain described in the file-level manifest at `docs/architecture/provenance/uix-styled.json`.
- **Modification description:** see file-level manifest at `docs/architecture/provenance/uix-styled.json` for per-file status.
- **Date incorporated:** 2026-08-29

## @primeuix/styles

- **Source repository:** https://github.com/primefaces/primeuix
- **Source package:** `@primeuix/styles`
- **Source version:** `2.0.3`
- **Source commit SHA:** none — confirmed provenance gap (same cause as above). Pinned instead by npm tarball integrity hash.
- **Tarball shasum:** `e42d14c138fe092683228d65a3f6de17de70d6a0`
- **Tarball integrity:** `sha512-2ykAB6BaHzR/6TwF8ShpJTsZrid6cVIEBVlookSdvOdmlWuevGu5vWOScgIwqWwlZcvkFYAGR/SUV3OHCTBMdw==`
- **Source path:** `packages/styles` (monorepo subdirectory)
- **Original license:** MIT (verified from `LICENSE` file inside the published npm tarball)
- **Copyright holder:** PrimeTek, 2025
- **Third-party notices:** none found upstream
- **Ultimate destination:** `packages/uix-styles` (Phase 1)
- **Modification status:** incorporated (Phase 1) — `base` module only; ~90 per-component style modules remain classified LATER PHASE per the Phase 1 spec, deferred to each component's own migration phase (2/3/4). `virtualscroller` (Scroller's style-token module) incorporated directly-ported, consumed by all three frameworks' own `packages/{ng,react,vue}/src/scroller/scroller-style.ts` modules. `paginator` (Paginator's style-token module) also incorporated directly-ported, consumed by all three frameworks' own `packages/{ng,react,vue}/src/paginator/paginator-style.ts` modules. No import adaptation needed (zero dependencies). Per-component structural CSS was also ported (reference-derived, Option B, not copied verbatim) into each framework's own style modules: for GAP-064 G3-A, 14 keys (avatar, chip, tag, skeleton, overlaybadge, knob, progressbar, progressspinner, metergroup, timeline, terminal, message, inlinemessage, toast) across 27 ng/vue style files; for GAP-064 G3-B, 10 keys (accordion, blockui, card, divider, fieldset, inplace, panel, scrollpanel, splitter, toolbar) across 20 ng/vue style files; for GAP-064 G3-C1, 5 keys (breadcrumb, dock, steps, stepper, tabs) across 10 ng/vue style files. GAP-064 G3-C2 (Menus) style modules are also reference-derived from this package. GAP-064 G3-E E-1 (Image, ImageCompare) style modules are also reference-derived from this package: 2 keys (image, imagecompare) across 4 ng/vue style files. The file-level entries for these ports are in `docs/architecture/provenance/{ng,vue}.json`. G3-E E-2 (Carousel, Galleria) style modules are also reference-derived from this package: 2 keys (carousel, galleria) across 4 ng/vue style files, with file-level entries in `docs/architecture/provenance/{ng,vue}.json`. G3-E E-3 (OrderList, PickList) style modules are also reference-derived from this package: 2 keys (orderlist, picklist) across 4 ng/vue style files, with file-level entries in `docs/architecture/provenance/{ng,vue}.json`. G3-E E-4 (DataView, OrganizationChart) style modules are also reference-derived from this package: 2 keys (dataview in ng/vue, organizationchart in vue) across 3 style files, with file-level entries in `docs/architecture/provenance/{ng,vue}.json`. ScrollPanel's shared module combines `@primeuix/styles` `src/scrollpanel/index.ts` with PrimeNG, PrimeReact and PrimeVue framework style sources. File-level detail: `docs/architecture/provenance/uix-styles.json`. G3-E E-1 Angular ImageCompare has a reference-derived style module with an Ultimate-authored retained-span adaptation (E1-V2 C1); file-level provenance is in `provenance/ng.json`.
- **Modification description:** see file-level manifest at `docs/architecture/provenance/uix-styles.json` for per-file status.
- **Date incorporated:** 2026-08-29

## @primeuix/motion

- **Source repository:** https://github.com/primefaces/primeuix
- **Source package:** `@primeuix/motion`
- **Source version:** `0.0.10`
- **Source commit SHA:** none — confirmed provenance gap (same cause as above). Pinned instead by npm tarball integrity hash.
- **Tarball shasum:** `9af4238226042d80518dd343c6481d03582e374a`
- **Tarball integrity:** `sha512-PsZwOPq79Scp7/ionshRcQ5xKVf9+zuLcyY5mf6onK8chHT5C9JGphmcIZ4CzcqxuGEpsm8AIbTGy+zS3RtzLA==`
- **Source path:** `packages/motion` (monorepo subdirectory)
- **Original license:** MIT (verified from `LICENSE` file inside the published npm tarball)
- **Copyright holder:** PrimeTek, 2025
- **Third-party notices:** none found upstream
- **Ultimate destination:** `packages/uix-motion` (Phase 1)
- **Modification status:** incorporated (Phase 1) — cross-package `@primeuix/*` import specifiers adapted to `@ultimate/uix-*` via `scripts/provenance/adapt-imports.mjs`; all other source retained verbatim. File-level detail: `docs/architecture/provenance/uix-motion.json`.
- **Modification description:** see file-level manifest at `docs/architecture/provenance/uix-motion.json` for per-file status.
- **Date incorporated:** 2026-08-29

## @primeuix/themes

- **Source repository:** https://github.com/primefaces/primeuix
- **Source package:** `@primeuix/themes`
- **Source version:** `2.0.3`
- **Source commit SHA:** none — confirmed provenance gap (same cause as the other `@primeuix/*` entries above). Pinned instead by npm tarball integrity hash.
- **Tarball shasum:** `c3919d49e818b3bbac611ab8d89a52d4ffed6815`
- **Tarball integrity:** `sha512-3fS1883mtCWhgUgNf/feiaaDSOND4EBIOu9tZnzJlJ8QtYyL6eFLcA6V3ymCWqLVXQ1+lTVEZv1gl47FIdXReg==`
- **Source path:** `packages/themes` (monorepo subdirectory)
- **Original license:** MIT (verified from `LICENSE` file inside the published npm tarball)
- **Copyright holder:** PrimeTek, 2025
- **Third-party notices:** none found upstream
- **Ultimate destination:** `packages/themes` (Phase 5)
- **Modification status:** incorporated (Phase 5) — Aura preset token values used as reference (Option B — reference, not verbatim), reimplemented under Ultimate naming/prefix for the five-component proof set (Button, Checkbox, Dialog, Menu, Tooltip) plus the base primitive/semantic tier. Remaining ~88 component preset modules and the Lara/Nora/Material preset families are not incorporated — out of Phase 5 scope.
- **Modification description:** see file-level manifest at `docs/architecture/provenance/themes.json` for per-file status.
- **Date incorporated:** 2026-09-01

## @ultimate/uix-data

- **Source repository:** none — no single upstream package. Mixed provenance: one function re-exported from an existing Ultimate package, five modules authored by Ultimate and verified against real pinned Prime source.
- **Source package:** n/a
- **Source version:** n/a
- **Ultimate destination:** `packages/uix-data`
- **Modification status:** incorporated — `equals` is re-exported unchanged from `@ultimate/uix-utils/object` (see that package's own `PROVENANCE.md` entry and `docs/architecture/provenance/uix-utils.json` for its provenance). The remaining five modules (`SelectionMode`, `SortMeta`/`SortMode`, `FilterMatchMode`/`FilterMetadata`, `PaginationState`/`getPageCount`, `calculateNumItemsInViewport`/`calculateLast`) are Ultimate-authored, each verified against real pinned PrimeNG 21.1.9, PrimeReact 10.9.9, and PrimeVue 4.5.5 source per the approved architecture research. File-level verification basis: `docs/architecture/provenance/uix-data.json`.
- **Modification description:** see file-level manifest at `docs/architecture/provenance/uix-data.json` for the specific real-source evidence backing each module.
- **Date incorporated:** 2026-09-01

---

**Excluded from Phase 0 core (not runtime dependencies of any confirmed baseline):** `@primeuix/forms`, `@primeuix/mcp`. See `docs/architecture/DEPENDENCIES.md` for exclusion rationale.

**Upstream provenance gap note:** the `primefaces/primeuix` GitHub repository has exactly one branch (`main`) and 17 lightweight tags, none reaching past bare version `0.6.0`. All four `@primeuix/*` packages above were published to npm with `gitHead: null`. This is PrimeTek's own upstream gap (repo archived mid-history), not a verification failure — see spec Finding 3 for full detail.

### Phase C Batch 3 source disclosure

OrderList, PickList, and DataView reference PrimeNG 21.1.9, PrimeReact 10.9.9, and PrimeVue 4.5.5. OrganizationChart references only PrimeReact 10.9.9 and PrimeVue 4.5.5; Angular is excluded by DECISION-D. The implementations are Ultimate-owned, framework-native components without Prime runtime dependencies. Per-file records are in provenance/ng.json, provenance/react.json, and provenance/vue.json.

Angular OrderList/PickList add the MIT-licensed @angular/cdk dependency solely for optional drag/drop. React uses native HTML5 events; Vue has no drag/drop. The exact CDK version and license verification are recorded in Task 0's commit and pnpm-lock.yaml.

### Prime-parity audit source disclosure

The Prime-parity Implementation Plans (GAP-041–GAP-070, `feature/prime-parity-audit-gaps`, 2026-09-27..2026-10-01) changed existing `ng`, `react` and `vue` components against the same pinned upstream baselines recorded above: PrimeNG 21.1.9, PrimeReact 10.9.9, PrimeVue 4.5.5, `@primeuix/styles` 2.0.3 and `@primeuix/themes` 2.0.3. No new upstream package or version was introduced, and no Prime runtime dependency was added. GAP-064 ported 71 Aura per-component preset modules from `@primeuix/themes` 2.0.3, each recorded in provenance/themes.json. GAP-063 added `packages/vue/src/stepper/StepperSeparator.vue`, recorded in provenance/vue.json.

### GAP-124 icon-spin source disclosure

The shared `.u-icon-spin` rule in `packages/uix-styled/src/stylesheet/icon-spin.ts` is adapted from PrimeNG 21.1.9 `icons/baseicon/style/baseiconstyle.ts` (identical in PrimeVue 4.5.5 `@primevue/icons`), renamed to the `u-` prefix. The reduced-motion stop and the `registerIconSpin()` helper are Ultimate-authored. Per-file records are in `docs/architecture/provenance/uix-styled.json`.

### GAP-098 box-model source disclosure

The per-component `border-box` rule built by `packages/uix-styled/src/stylesheet/box-model.ts` is reference-derived from PrimeReact 10.9.9 `components/lib/componentbase/ComponentBase.js` (`.p-component, .p-component * { box-sizing: border-box }`) and `@primeuix/styles` 2.0.3 `base` (`*, ::before, ::after { box-sizing: border-box }`). Ultimate's form is authored (ADR-063): one rule per component, scoped to that component's own root, overlay, panel, mask and list classes (and `*Root`/`*Overlay`/`*Mask` keys), with `:where()` zero specificity and no page-wide selector; the Angular, Vue and React cores register it from their existing style-registration points. Per-file records are in `docs/architecture/provenance/uix-styled.json`.

### A6 shared base source disclosure

`packages/uix-styles/src/base/index.ts` is `@primeuix/styles` 2.0.3 `base` renamed to the `u-` prefix (ADR-081). The page-wide `box-sizing` rule and the PrimeIcons `.pi` rule are not ported, and the `--px-mask-background` wrapper is dropped. `registerSharedBase()` in `packages/uix-styled/src/stylesheet/base.ts` is Ultimate-authored; the Angular, React and Vue cores call it once, next to `registerThemeVariables`. Per-file records are in `docs/architecture/provenance/uix-styles.json` and `docs/architecture/provenance/uix-styled.json`.

### F4 preset global style source disclosure

`packages/themes/src/presets/aura/css.ts` is the Aura preset's top-level `css` string, copied from `@primeuix/themes` 2.0.3 `aura/css` (source class COPY, ADR-064): one selector list and one `transition: none` declaration block. Ultimate renames the class names to its own (`u-` prefix; `cascade-select`, `multi-select` and `table` for upstream's `cascadeselect`, `multiselect` and `datatable`) and leaves out the selectors for Tree, TreeTable and PanelMenu item content, which have no Ultimate class yet. `registerThemeVariables()` in `packages/uix-styled/src/stylesheet/theme-variables.ts` registers that string as the global style (`u-global-style`), after the common variables, following PrimeNG 21.1.9 `basecomponent.ts:355-360` and PrimeVue 4.5.5 `BaseComponent.vue:170-175`; the Angular, React and Vue cores call it from their existing registration points. Per-file records are in `docs/architecture/provenance/themes.json` and `docs/architecture/provenance/uix-styled.json`.

### GAP-132 batch 2 correction source disclosure

The GAP-132 correction of GAP-094 batch 2 (2026-10-16) recorded two kinds of source lineage beyond the per-package entries above.

- **PrimeNG material in the React and Vue packages.** `packages/react/src/chip/chip.tsx` and `packages/vue/src/chip/Chip.vue` retain a statement from PrimeNG 21.1.9 `packages/primeng/src/chip/chip.ts` (source class COPY under ADR-064). `packages/react/THIRD-PARTY-NOTICES.md` and `packages/vue/THIRD-PARTY-NOTICES.md` therefore add the PrimeNG Community Versions MIT notice, excluding the LTS section.
- **PrimeReact theme CSS.** `packages/react/src/chip/chip-style.ts` and `packages/react/src/tag/tag-style.ts` retain declaration values from PrimeReact 10.9.9 theme CSS: `public/themes/saga-blue/theme.css` and `public/themes/tailwind-light/theme.css`. The `primereact` package distributes these as `resources/themes`.
- **Limited exception (ADR-065).** That theme source lies outside the `components/lib` source path recorded in the PrimeReact entry above. [ADR-065](DECISIONS.md#adr-065--limited-exception-two-pre-existing-react-stylesheets-retain-primereact-theme-css-values-outside-componentslib) records it as an explicitly limited exception for these two pre-existing Phase C Batch 1 files only. The PrimeReact source boundary stays `components/lib`, and theme CSS is not authorized as a source for any other file or future work.
- **Legal review.** Whether any further notice is required is a legal question for company-policy review (Blueprint §8).

### Storybook docs tooling disclosure

Storybook docs tooling and generated API pages from Ultimate metadata; no Prime-derived source incorporated. `@storybook/addon-docs` 10.6.0 is registered in `packages/{ng,react,vue}/.storybook/main.ts`, and each `packages/{ng,react,vue}/src/<component>/<component>.api.mdx` page is generated by `packages/component-metadata/scripts/generate-api-docs.mjs` from the `@ultimate/component-metadata` records.

### W1 React Toolbar style source disclosure

The Workstream 1 pilot (ADR-067) rewrote `packages/react/src/toolbar/toolbar-style.ts` so the React Toolbar consumes Aura `toolbar.*` tokens through `dt()`. Its structural rules (flex layout, `padding`, `background`, `border`, `color`, `border-radius` and `gap` driven by `dt('toolbar.*')`, and the `start`/`center`/`end` slot rules) are the same declarations as `packages/vue/src/toolbar/toolbar-style.ts`, which records them as the applicable `@primeuix/styles` 2.0.3 toolbar structural CSS. The earlier literal fallbacks (`#f9fafb`, `#e5e7eb`, `6px`) are removed, and no PrimeReact theme CSS is added. The per-file source classification for this file is recorded in the W1 manifest-only batch (evidence): COPY from `ToolbarBase.js` and `@primeuix/styles@2.0.3` toolbar (ADR-064).

### W2 menu behaviour fixes source disclosure

Workstream 1 wave W2 fixed three menu defects against the pinned upstream baselines recorded above (PrimeNG 21.1.9, PrimeVue 4.5.5). No new upstream package or version was introduced, and no Prime runtime dependency was added.

- **GAP-086, ContextMenu keyboard navigation.** `packages/ng/src/context-menu/context-menu.ts` and `packages/vue/src/context-menu/ContextMenu.vue` adapt the keyboard model of PrimeNG 21.1.9 `contextmenu/contextmenu.ts` and PrimeVue 4.5.5 `contextmenu/ContextMenu.vue`: opening focuses the list, `aria-activedescendant` names the focused item, and `onKeyDown`'s ArrowDown/ArrowUp (no wrap, skipping separators and disabled items), Home/End, Enter/Space (clicking the item link) and Tab (close) handlers are reduced to Ultimate's flat item list. Submenu keys and type-ahead search are not ported. The code is Ultimate-authored.
- **GAP-085, disabled MegaMenu column items.** `packages/ng/src/mega-menu/mega-menu-column.ts` and `packages/vue/src/mega-menu/MegaMenuColumnGroup.vue` emit the existing `u-megamenu-item-disabled` class on disabled column items, as PrimeNG 21.1.9 and PrimeVue 4.5.5 `MegaMenuSub` emit their disabled class.
- **GAP-084, Vue open state for plain model arrays.** `packages/vue/src/tiered-menu/TieredMenuSub.vue`, `packages/vue/src/menubar/MenubarSub.vue` and `packages/vue/src/mega-menu/MegaMenu.vue` compare the open item with `toRaw`. This is an Ultimate-authored correction; it incorporates no new Prime-derived source.

### A1 theme-change propagation source disclosure

Ticket #171 (spec #167) makes already-mounted components follow `Theme.setTheme`, `setPreset` and `setOptions`. `packages/uix-styled/src/stylesheet/index.ts` keeps its upstream shape and replaces the empty `@todo` `update()` (present in the pinned `@primeuix/styled` 0.7.4 `src/stylesheet/index.ts`) with an in-place rewrite plus an `updateStyleElement` hook. `packages/uix-styled/src/stylesheet/theme-variables.ts` subscribes each sheet to `theme:change` and rewrites its variable blocks and structural CSS; it is reference-derived from PrimeVue 4.5.5 `BaseComponent.vue` (`_themeChangeListener`, `_load`) and PrimeNG 21.1.9 `basecomponent.ts` (`_themeChangeListener`), which share only the event name and the behavior of reloading the variables. The per-sheet `WeakMap`, the `WeakRef` subscription, `registerComponentCss` and the `updateStyleElement` overrides in `ng-core`, `react-core` and `vue-core` are Ultimate-authored; PrimeReact 10.9.9 `useStyle.js` `update()` is the only upstream counterpart for the one-line `textContent` write. Per-file records are in `docs/architecture/provenance/uix-styled.json`, `ng-core.json`, `react-core.json` and `vue-core.json`.

### F7 registration-key normalization source disclosure

Ticket #174 (spec #167) makes React's kebab-case registration names (`input-text`, `date-picker`, `confirm-dialog`) find their flat Aura keys. `packages/uix-styled/src/stylesheet/theme-variables.ts` now reads a component's preset block under the registration name with its hyphens removed, in one private helper that both the first registration and the `theme:change` rewrite use. The block stays registered under the name it was given. This is Ultimate-authored and has no upstream counterpart: PrimeNG 21.1.9 and PrimeVue 4.5.5 components register under the flat Aura key itself (ADR-051). No upstream code or wording is incorporated and no new upstream package or version was introduced. The per-file record is in `docs/architecture/provenance/uix-styled.json`; the class stays REFERENCE.

### A5 per-instance unstyled and dt source disclosure

Ticket #175 (spec #167, ADR-085) builds per-instance `unstyled` and `dt` in `ng-core`, `react-core` and `vue-core`. The behavior is reference-derived from the pinned baselines, read from the vendor archives and never imported (ADR-004): PrimeNG 21.1.9 `basecomponent.ts` (`$unstyled`, scoped theme loading, `cx`), PrimeVue 4.5.5 `BaseComponent.vue` (`isUnstyled`, scoped theme loading, the `dt` watcher and lifecycle hooks) and PrimeReact 10.9.9 `useHandleStyle.js` and `ComponentBase.js` (`isUnstyled`, base versus component style loading). The following are Ultimate-authored: `packages/uix-styled/src/stylesheet/scoped-theme.ts` (`createScopedTheme`, which reuses the in-package `presetKey` and the `theme:change` event of A1 and removes the `<style>` element on dispose), the Vue `WeakMap` per-instance state and `uuid("pc")` selector, the React `useEffect` registration keyed on `unstyled`, and the Angular `registerStyles` split and `DestroyRef` disposal. React `dt` has no counterpart because PrimeReact 10.9.9 has no per-instance `dt` API. No upstream code or wording is incorporated verbatim and no new upstream package or version was introduced. Per-file records are in `docs/architecture/provenance/uix-styled.json`, `ng-core.json`, `react-core.json`, `react.json` and `vue-core.json`; `scoped-theme.ts` is REFERENCE.

### A0 shared PassThrough source disclosure

Ticket #170 (spec #167, ADR-077, ADR-079, ADR-080) builds one instance-level `pt`/`ptOptions` mechanism per framework against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives (ADR-064).

- **`passthrough.ts` in `ng-core`, `react-core` and `vue-core` (source class COPY, sub-label `adapted`).** Each file keeps the statements and control flow of the oracle's pass-through resolver: PrimeNG `basecomponent.ts` `_getPTValue`, PrimeReact `ComponentBase.js` `getPTValue`, PrimeVue `BaseComponent.vue` `_getPTValue`. That covers the `searchOut` test, the self, datasets and global construction, the `data-pc-name`, `data-pc-section` and `data-pc-extend` rules and the merge formula, rewritten as typed free functions. The global and default `pt` lookups against the config are replaced by one `context.global` input, so the global source, `usePassThrough`, `pt.hooks` and the `$attrSelector` dataset are not present. The oracle oddities that were ported as they are are listed in ADR-080.
- **`UBaseComponent` (`ng-core`) and `createBaseComponent` (`vue-core`).** They gain the `pt`/`ptOptions` inputs or props and the `ptm`, `ptms` or `ptmi`, and `ptmo` members, with the host-instance lookup of ADR-079. `ptms`/`ptmo` and the `ptm` and `$params` shapes follow PrimeNG `basecomponent.ts`; the Vue provide and inject of `$parentInstance` and the `hostName` walk follow PrimeVue `BaseComponent.vue`. `component-base.ts` in `react-core` is unchanged.
- **`parent-instance.token.ts` (`ng-core`, source class REFERENCE).** It shares only the interface facts of PrimeNG's `PARENT_INSTANCE` token with the oracle; name, typing and comments are Ultimate's. Ultimate Angular has no `hostName` input, because PrimeNG's `_getHostInstance` compares `this.$name` with `hostName` and so does not resolve (ADR-079).
- **Pilot `Card` in `ng`, `react` and `vue` (source class COPY, sub-label `adapted`).** The three Card files had no manifest entry. They gain one now because they carry the passthrough wiring, each compared side by side with PrimeNG `card/card.ts`, PrimeReact `card/Card.js` and PrimeVue `card/Card.vue`. The other Card files (`card-style.ts` entries aside) keep their pre-existing missing-manifest status and are not part of this change.
- **Specs.** The three `passthrough.spec.ts` files are Ultimate-authored; the oracles ship no spec for these files.

Per-file records are in `docs/architecture/provenance/ng-core.json`, `react-core.json`, `vue-core.json`, `ng.json`, `react.json` and `vue.json`.

### F6 CSS layer-order registration source disclosure

Ticket #173 (spec #167) registers the `@layer` order statement when `cssLayer` is on. `packages/uix-styled/src/stylesheet/theme-variables.ts` now sets the statement from `Theme.getLayerOrderCSS()` under `u-layer-order`, first in the sheet, after the common and component variable blocks have recorded their layer names, and again after `theme:change`. It is reference-derived from PrimeNG 21.1.9 `basecomponent.ts:375-381` and PrimeVue 4.5.5 `BaseComponent.vue:191-197`, which load a `layer-order` style with `first: true`; they share only the `Theme.getLayerOrderCSS` call, the `first` placement and the order-after-variables sequence. `packages/uix-styled/src/stylesheet/index.ts` gains an optional `first` flag on `add` and `update` and keeps its upstream shape otherwise (the class stays COPY). The `createStyleElement` overrides in `ng-core`, `react-core` and `vue-core` prepend a `first` element to the document head with one standard DOM call, as PrimeNG `usestyle.ts:29` and PrimeVue `UseStyle.js:57` do. PrimeReact 10.9.9 has no layer-order mechanism: a search of `components/lib` finds no `cssLayer`, `getLayerOrder` or `layer-order`, only `@layer primereact` written into its component CSS. No new upstream package or version was introduced. Per-file records are in `docs/architecture/provenance/uix-styled.json`, `ng-core.json`, `react-core.json` and `vue-core.json`.

### L0a InputText source disclosure

Ticket #188 (spec #167, ADR-086) brings InputText to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives re-fetched into `.vendor-cache` (ADR-064).

- **React `input-text.tsx` and `input-text-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeReact `inputtext/InputText.js` and `InputTextBase.js`. The single native input, the prop merge with `ptm('root')`, the `p-filled` rule and the root class resolver keys are upstream's. `keyfilter`, `tooltip` and `validatePattern` stay separate composition (ADR-086), and `size` is Ultimate's visual-size prop. The CSS is the shared `@ultimate/uix-styles/inputtext` module.
- **Vue `InputText.vue` and `input-text-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeVue `inputtext/InputText.vue` and `style/InputTextStyle.js`. The template bindings, `onInput`, `dataP` and the root class resolver keys are upstream's; the `formField` merge is absent. The hand-ported CSS copy is replaced by the shared module.
- **Vue `BaseInputText.ts` and the three barrels (source class REFERENCE).** They share only interface facts with the compared upstream files. `BaseInputText.ts` now passes its name and style through `createBaseInput(options)` instead of shadowing `cx` and `mounted`.
- **Angular `input-text.ts` and `input-text-style.ts`.** The existing entries gain the `uSize` input, the `UBind` root binding and the `.ng-invalid.ng-dirty` rules.
- **Specs.** The InputText specs are Ultimate-authored.

The seven React and Vue InputText files left `known-missing.json` because they now have manifest entries. Per-file records are in `docs/architecture/provenance/ng.json`, `react.json`, `vue.json` and `vue-core.json`.

### L0a Avatar source disclosure

Ticket #201 (spec #167, ADR-087) brings Avatar and AvatarGroup to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives re-fetched into `.vendor-cache` (ADR-064).

- **Angular `avatar.ts` and `avatar-group.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `avatar/avatar.ts` and `avatargroup/avatargroup.ts`. The content order, the `label`, `icon`, `image`, `size`, `shape` and aria inputs, the emit-only `onImageError` and the content-projecting group host are upstream's. `pt`, `unstyled` and `dt` come from `UBaseComponent` and the `UBind` host directive.
- **React `avatar.tsx` and `avatar-group.tsx` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeReact `avatar/Avatar.js` and `avatargroup/AvatarGroup.js`. The content order, `imageAlt`, `imageFallback`, `onImageError`, the clickable class, the group's `role="group"` span and the prop merge with `ptm('root')` are upstream's. The `template` function prop is replaced by `children`. A fallback after a failed image is kept when `onImageError` is supplied (user ruling 2026-11-18).
- **Vue `Avatar.vue` and `AvatarGroup.vue` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeVue `avatar/Avatar.vue` and `avatargroup/AvatarGroup.vue`. The default slot, the `icon` slot, the emit-only `@error` and `ptmi('root')` are upstream's; the `data-p` attribute is absent. The `icon` slot is wrapped in a span carrying `u-avatar-icon` and the icon `ptm`, which is Ultimate's (ADR-087, divergence 5).
- **Style resolvers (source class COPY, sub-label `adapted`).** The six `avatar-style.ts` and `avatar-group-style.ts` files keep the upstream class resolver keys under the `u-` prefix. Their CSS is the shared `packages/uix-styles/src/avatar/index.ts`.
- **`packages/uix-styles/src/avatar/index.ts` (source class COPY, sub-label `adapted`).** The `@primeuix/styles` 2.0.3 avatar module with `.p-avatar*` renamed to `.u-avatar*`, plus one added rule, `.u-avatar-clickable { cursor: pointer; }`, which is PrimeReact's own click styling.
- **`BaseAvatar.ts`, `BaseAvatarGroup.ts` and the barrels (source class REFERENCE).** They share only interface facts with the compared upstream files.
- **Specs.** The Avatar and AvatarGroup specs are Ultimate-authored.

The 18 Avatar files left `known-missing.json` because they now have manifest entries. Per-file records are in `docs/architecture/provenance/ng.json`, `react.json`, `vue.json` and `uix-styles.json`.

### L0a Badge source disclosure

Ticket #202 (spec #167, ADR-088) brings Badge, OverlayBadge and the attribute form to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **Angular `badge.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `badge/badge.ts`. The `Bind` host directive, the `ptms(['host', 'root'])` binding and the `PARENT_INSTANCE` provider (renamed `UBind` and `U_PARENT_INSTANCE`) are upstream's. The attribute form is not in this file; it is `badge-directive.ts` (ADR-088).
- **Angular `overlay-badge.ts` (source class COPY, sub-label `adapted`).** The root div, the `[pBind]` pairing (renamed `uBind`), the `pcBadge` forwarding and the `ptm('host')` binding are upstream's from PrimeNG `overlaybadge/overlaybadge.ts`. `badgeStyle` and `badgeStyleClass` stand in for `style` and `styleClass`.
- **Angular `badge-directive.ts` (new, source class COPY, sub-label `adapted`).** Compared side by side with `BadgeDirective` in PrimeNG `badge/badge.ts`. The inputs (`badgeDisabled`, `badgeSize`, `severity`, `value`, `badgeStyle`, `badgeStyleClass`) and the result (a badge inside the host, the host marked as an overlay) are upstream's. It creates a real `UBadge` with `createComponent` instead of a hand-built span, takes the overlay look from `overlay-badge-style.ts`, and forwards `pt` as `pcBadge` and `unstyled` to the badge in place of `pBadgePT` and `pBadgeUnstyled`. The deprecated `size` setter and the first-child targeting are not carried (ADR-088).
- **React `badge.tsx` and `badge-style.ts` (new, source class COPY, sub-label `adapted`).** Compared side by side with PrimeReact `badge/Badge.js` and `BadgeBase.js`. The root span with `value`, the `mergeProps` of the component's props, the remaining props and `ptm('root')`, and the class modifiers (dot, single character, large, extra large, severity) are upstream's. The inline `@layer primereact` CSS is replaced by the shared `@ultimate/uix-styles/badge` module (ADR-082). The imperative handle is replaced by a ref to the span.
- **React `index.ts` (new, source class REFERENCE).** A barrel that shares only the exported component with PrimeReact's badge module.
- **React `button.tsx`.** The existing entry notes that the badge now renders through `UBadge`.
- **Vue `Badge.vue` and `OverlayBadge.vue` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeVue `badge/Badge.vue` and `overlaybadge/OverlayBadge.vue`. The `v-bind="ptmi('root')"` root, the slot fallback to `value`, and the composed badge with `:pt="ptm('pcBadge')"` are upstream's. The `data-p` attribute and the `v-badge` provide pair are not carried.
- **Specs and story.** The Badge, OverlayBadge and directive specs and the React story are Ultimate-authored.

The two Vue files and the Angular `overlay-badge.ts` left `known-missing.json` because they now have manifest entries. Per-file records are in `docs/architecture/provenance/ng.json`, `react.json` and `vue.json`.

### L0a Toolbar source disclosure

Ticket #205 (spec #167, ADR-089) brings Toolbar to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **Angular `toolbar.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `toolbar/toolbar.ts`. The `[pBind]="ptm('x')"` pairing on each region (renamed `uBind`), `hostDirectives`, the `ptms(['host', 'root'])` root binding in `ngAfterViewChecked` and the `PARENT_INSTANCE` provider (renamed `U_PARENT_INSTANCE`) are upstream's. The `PrimeTemplate` fallbacks, `styleClass`, `getBlockableElement()` and `ToolbarModule` stay out (ADR-089).
- **React `toolbar.tsx` (re-classified from REFERENCE to COPY, sub-label `adapted`).** The source re-read found upstream statements in the file: the per-region `mergeProps({ className: cx(x) }, ptm(x))` pairing, the root `mergeProps` with the remaining props and `ptm('root')`, and the function form of the regions. The `left` and `right` aliases and the imperative handle stay out; regions render only when provided (ADR-089).
- **Vue `Toolbar.vue` (source class COPY, sub-label `adapted`).** The root line now carries `v-bind="ptmi('root')"` and each region carries `v-bind="ptm(x)"`, as upstream's template does; regions render conditionally (ADR-089).
- **Specs.** The Toolbar specs are Ultimate-authored.

Per-file records are in `docs/architecture/provenance/ng.json`, `react.json` and `vue.json`.

### F13 motion default name source disclosure

`packages/uix-motion/src/config/index.ts` is copied from `@primeuix/motion` (source class COPY, ADR-064). Ticket #177 (spec #167) changes one value in `DEFAULT_MOTION_OPTIONS`: the default `name` is `"u"` instead of upstream's `"p"`, so a `createMotion` call without a name generates `u-enter-*` and `u-leave-*` classes, matching the `u` prefix Ultimate already uses for the theme, the CSS layer and the SSR attribute. Every Dialog and Menu call site in Angular, React and Vue already passes its own `u-dialog` or `u-menu` name, so no component source changed and no new upstream package or version was introduced. The file-level record is `docs/architecture/provenance/uix-motion.json`, with the sub-label moved from `import-path-adapted` to `adapted`.

### L0a FloatLabel source disclosure

Ticket #191 (spec #167, ADR-090) brings FloatLabel to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **`packages/uix-styles/src/floatlabel/index.ts` (source class COPY, sub-label `adapted`).** Recovered from `@primeuix/styles` 2.0.3 `floatlabel`. The `.p-floatlabel*` selectors are renamed to `.u-float-label*`, and the sibling-field selectors are changed to the classes the Ultimate siblings emit; the state classes stay `p-filled`, `p-invalid` and `p-inputwrapper-*`. The two padding selectors the earlier local copies lacked are carried from upstream.
- **Angular `float-label.ts` and `float-label-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `floatlabel/floatlabel.ts` and `floatlabelstyle.ts`. The template, host class, `variant` input, `Bind` binding and parent-instance provider are upstream's; the `.ng-invalid.ng-dirty` rule is upstream's.
- **React `float-label.tsx` and `float-label-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `FloatLabel.js` and `FloatLabelBase.js`. The root span, the prop merge with `ptm('root')` and the root class key are upstream's; the hand-written CSS is replaced by the shared module.
- **Vue `FloatLabel.vue` and `float-label-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeVue `FloatLabel.vue` and `FloatLabelStyle.js`. The root span, `ptmi('root')` and the class key are upstream's; the hand-ported CSS copy is replaced by the shared module.
- **Vue `BaseFloatLabel.ts` and the three barrels (source class REFERENCE).** They share only interface facts with the compared upstream files.
- **Specs and stories.** The FloatLabel specs and stories are Ultimate-authored.

The ten FloatLabel source files left `known-missing.json` because they now have manifest entries. Per-file records are in `docs/architecture/provenance/ng.json`, `react.json`, `vue.json` and `uix-styles.json`.

### L0a IconField source disclosure

Ticket #192 (spec #167, ADR-091) brings IconField and InputIcon to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **`packages/uix-styles/src/iconfield/index.ts` (source class COPY, sub-label `adapted`).** Recovered from `@primeuix/styles` 2.0.3 `iconfield`. The `.p-iconfield*` and `.p-inputicon` selectors are renamed to `.u-icon-field*` and `.u-input-icon`, and the sibling-field selectors are changed to the classes the Ultimate siblings emit (`.u-inputtext`, `.p-inputwrapper`, and `-sm`/`-lg` under both `u-inputtext-*` and `u-inputfield-*`).
- **Angular `icon-field.ts` and `icon-field-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `iconfield/iconfield.ts`, `inputicon/inputicon.ts` and `iconfieldstyle.ts`. The templates, the `iconPosition` input and its host class, the `Bind` binding and the parent-instance provider are upstream's. The instance tokens and the deprecated `styleClass` input are not carried. `aria-hidden` on InputIcon is an Ultimate addition (user ruling).
- **React `icon-field.tsx` and `icon-field-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `IconField.js`, `InputIcon.js` and `IconFieldBase.js`. The root element, the prop merge with `ptm('root')` and the root class key are upstream's. `iconPosition` defaults to `left`, where PrimeReact defaults to `right` (user ruling). The `cloneElement` injection is not carried. The hand-written CSS is replaced by the shared module.
- **Vue `IconField.vue`, `InputIcon.vue` and `icon-field-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeVue `IconField.vue`, `InputIcon.vue` and `IconFieldStyle.js`. The root elements, `ptmi('root')` and the class keys are upstream's. `aria-hidden` sits before `v-bind` so it can be replaced, where PrimeVue writes it after. The hand-ported CSS copy is replaced by the shared module.
- **Vue `BaseIconField.ts`, `BaseInputIcon.ts` and the three barrels (source class REFERENCE).** They share only interface facts with the compared upstream files.
- **Specs and stories.** The IconField specs and stories are Ultimate-authored.

The twelve IconField source files left `known-missing.json` because they now have manifest entries. Per-file records are in `docs/architecture/provenance/ng.json`, `react.json`, `vue.json` and `uix-styles.json`.

### L0a IftaLabel source disclosure

Ticket #193 (spec #167, ADR-092) brings IftaLabel to parity in Angular and Vue against the pinned oracles PrimeNG 21.1.9 and PrimeVue 4.5.5. PrimeReact ships no IftaLabel, so React has no component and no entry. No Prime package is a dependency (ADR-004). The `.vendor-cache` archives are absent in this worktree, so the sources were read from the installed `primeng` 21.1.9 (`fesm2022/primeng-iftalabel.mjs`), `primevue` 4.5.5 (`iftalabel/*.vue`) and `@primeuix/styles` 2.0.3 (`dist/iftalabel/index.mjs`) packages in `node_modules` (ADR-064).

- **`packages/uix-styles/src/iftalabel/index.ts` (source class COPY, sub-label `adapted`).** Recovered from `@primeuix/styles` 2.0.3 `iftalabel`. The `.p-iftalabel*` selectors are renamed to `.u-ifta-label*` and `.p-inputicon` to `.u-input-icon`, and the sibling-field selectors are changed to the classes the Ultimate siblings emit; the state classes stay `p-invalid` and `p-inputwrapper-focus`. The two padding selectors the earlier local copies lacked are carried from upstream.
- **Angular `ifta-label.ts` and `ifta-label-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `iftalabel.ts` and `iftalabelstyle.ts`. The template, host class, `Bind` binding and parent-instance provider are upstream's; the `.ng-invalid.ng-dirty` rule is upstream's and was missing from the local copy.
- **Vue `IftaLabel.vue` and `ifta-label-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeVue `IftaLabel.vue` and `IftaLabelStyle.js`. The root span, `ptmi('root')` and the class key are upstream's; the hand-ported CSS copy is replaced by the shared module.
- **Vue `BaseIftaLabel.ts` and the barrels (source class REFERENCE).** They share only interface facts with the compared upstream files.
- **Specs and stories.** The IftaLabel specs and stories are Ultimate-authored.

The seven IftaLabel source files left `known-missing.json` because they now have manifest entries. Per-file records are in `docs/architecture/provenance/ng.json`, `vue.json` and `uix-styles.json`.

### L0a InputGroup source disclosure

Ticket #194 (spec #167, ADR-093 and ADR-094) brings InputGroup to parity in Angular and Vue against the pinned oracles PrimeNG 21.1.9 and PrimeVue 4.5.5. PrimeReact ships no InputGroup component, only a CSS pattern, so the React components are Ultimate-authored (ADR-094). No Prime package is a dependency (ADR-004). The sources were read from the installed `primeng` 21.1.9, `primevue` 4.5.5 and `@primeuix/styles` 2.0.3 packages in `node_modules` (ADR-064).

- **`packages/uix-styles/src/inputgroup/index.ts` (source class COPY, sub-label `adapted`).** Recovered from `@primeuix/styles` 2.0.3 `inputgroup`. The `.p-inputgroup*` selectors are renamed to `.u-input-group*`, and the `.p-iconfield`, `.p-floatlabel` and `.p-iftalabel` wrappers to `.u-icon-field`, `.u-float-label` and `.u-ifta-label`. The text-field selector is changed to `.u-inputtext`, and the focus rule keys on the `.p-focus` state class the Select family emits. The `.p-inputwrapper` and `.p-inputwrapper-focus` state classes are kept.
- **Angular `input-group.ts` and `input-group-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `inputgroup.ts`, `inputgroupaddon.ts` and their style modules. The template, host class, `Bind` binding and the `p-button` and `p-inputmask` host-element rules are upstream's, renamed to `u-button` and `u-input-mask`. The `:first-child` guard on the button reset rule is dropped (ADR-093).
- **Vue `InputGroup.vue`, `InputGroupAddon.vue` and `input-group-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeVue `InputGroup.vue`, `InputGroupAddon.vue` and their style modules. The root element, the default slot and the class key are upstream's; the `ptmi('root')` binding is added in #194.
- **Vue `BaseInputGroup.ts`, `BaseInputGroupAddon.ts` and the barrel (source class REFERENCE).** They share only interface facts with the compared upstream files.
- **React `input-group.tsx`, `input-group-style.ts` and `index.ts` (source class AUTHORED).** No upstream file exists. They mirror the Angular and Vue components and consume the shared module.
- **Specs and stories.** Ultimate-authored.

The nine InputGroup source files left `known-missing.json` because they now have manifest entries (three Angular, six Vue). Per-file records are in `docs/architecture/provenance/ng.json`, `vue.json` and `uix-styles.json`.

### L0a InputMask source disclosure

Ticket #190 (spec #167, ADR-095) brings InputMask to parity in Angular, React and Vue against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004). The sources were read from the installed `primeng` 21.1.9 and `primevue` 4.5.5 packages in `node_modules` and the pinned PrimeReact source in `.vendor-cache` (ADR-064).

- **Angular `input-mask.ts` and `input-mask-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `inputmask.ts` and its style module. The component and directive surface, the clear icon and the control value accessor wiring are upstream's. The directive is `[uInputMask]`, and the pass-through names are unprefixed (ADR-095). PrimeNG's `BaseComponent`, injected style services and NgModule wrapper are not carried.
- **Angular `input-mask-engine.ts` (source class COPY, sub-label `adapted`).** The buffer algorithm moved out of the component into one engine shared by the component and the directive. Composition guards, the deferred paste reformat and the re-entrancy flag are Ultimate additions.
- **React `input-mask.tsx` and `input-mask-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `InputMask.js` and `InputMaskBase.js`. The algorithm is upstream's. Two upstream defects are corrected (Delete at a collapsed caret, and the controlled-echo wipe). The style registers the shared `@ultimate/uix-styles/inputtext` CSS under the `inputtext` key (ADR-095).
- **Vue `InputMask.vue` and `input-mask-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeVue `InputMask.vue` and `InputMaskStyle.js`. The nested `InputText` render and the algorithm are upstream's; the differences are listed in ADR-095.
- **Vue `BaseInputMask.ts` and the barrels (source class REFERENCE).** They share only interface facts with the compared upstream files. The Angular barrel is authored.
- **Specs and stories.** Ultimate-authored.

The ten InputMask source files left `known-missing.json` because they now have manifest entries (three Angular, three React, four Vue). The new Angular engine file has its own entry. Per-file records are in `docs/architecture/provenance/ng.json`, `react.json` and `vue.json`.

### L0a TriStateCheckbox source disclosure

Ticket #209 (spec #167, ADR-096) brings the React TriStateCheckbox to parity against the pinned oracle PrimeReact 10.9.9. PrimeNG 21.1.9 and PrimeVue 4.5.5 ship no such control, so Angular and Vue have no component and no entry. No Prime package is a dependency (ADR-004). The sources were read from the pinned PrimeReact archive in `.vendor-cache` (ADR-064).

- **React `tri-state-checkbox.tsx` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeReact `TriStateCheckbox.js`. The cycle, the guards, the key handling, the markup, the change event shape, the forwarded ARIA, the icons, the focus callbacks, autoFocus and the ref handle are upstream's. PrimeReact's context, base props and internal value state are replaced by `useComponentBase`, `createPassThrough`, `useMergeProps` and a value derived from the prop. The differences are listed in ADR-096.
- **React `tri-state-checkbox-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `TriStateCheckboxBase.js`. The root class and its modifiers follow upstream's; the CSS stays hand-authored (ADR-067(c)).
- **React `index.ts` (source class REFERENCE).** It shares only the exported names with the compared upstream entry point.
- **Spec and stories.** Ultimate-authored.

The three TriStateCheckbox source files left `known-missing.json` because they now have manifest entries. Per-file records are in `docs/architecture/provenance/react.json`.

### L0a Textarea source disclosure

Ticket #189 (spec #167, ADR-097) brings Textarea to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **`packages/uix-styles/src/textarea/index.ts` (source class COPY, sub-label `adapted`).** Recovered from `@primeuix/styles` 2.0.3 `textarea`. The `.p-textarea*` selectors are renamed to `.u-textarea*`; `p-invalid` and `p-variant-filled` are kept.
- **Angular `textarea.ts` and `textarea-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `textarea/textarea.ts` and `textareastyle.ts`. The directive shape, the inputs, the `onResize` output, the NgControl sync, the Fluid lookup, the `Bind` binding and the class resolver are upstream's. `resize()` treats a missing `max-height` as no cap, and the `ngAfterViewChecked` trigger is replaced by `NgControl.valueChanges`. `pSize` is `uSize`. The `config.inputStyle()` and `config.inputVariant()` fallback is not carried.
- **React `input-textarea.tsx` and `input-textarea-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `InputTextarea.js` and `InputTextareaBase.js`. The root element, the resize routine and its triggers, the prop merge with `ptm('root')` and the root class key are upstream's. `p-filled` is derived from the value, `size` is an Ultimate addition, and `keyfilter` and `tooltip` are not carried. The hand-written CSS is replaced by the shared module.
- **Vue `Textarea.vue` and `textarea-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeVue `Textarea.vue` and `TextareaStyle.js`. The root element, `ptmi('root')`, the `ResizeObserver` resize and the class keys are upstream's. `formField` is not carried. The hand-ported CSS copy is replaced by the shared module.
- **Vue `BaseTextarea.ts` and `index.ts` and the Angular and React barrels (source class REFERENCE).** They share only interface facts or exported names with the compared upstream files.
- **Specs and stories.** Ultimate-authored.

The eleven Textarea source files left `known-missing.json` because they now have manifest entries. Per-file records are in `docs/architecture/provenance/ng.json`, `react.json`, `vue.json` and `uix-styles.json`.

### L0a MultiStateCheckbox source disclosure

Ticket #208 (spec #167, ADR-099) brings the React MultiStateCheckbox to parity against the pinned oracle PrimeReact 10.9.9. PrimeNG 21.1.9 and PrimeVue 4.5.5 ship no such control, so Angular and Vue have no component and no entry. No Prime package is a dependency (ADR-004). The sources were read from the pinned PrimeReact archive in `.vendor-cache` (ADR-064).

- **React `multi-state-checkbox.tsx` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeReact `MultiStateCheckbox.js`. The cycle, the `empty` wrap, the option resolution, the change event shape, the Space handling, the live region, the forwarded ARIA, autoFocus, the focus callbacks and the ref handle are upstream's. PrimeReact's context, base props and nested `<Checkbox>` are replaced by `useComponentBase`, `createPassThrough`, `useMergeProps` and a self-contained `role="checkbox"` box. The differences are listed in ADR-099.
- **React `multi-state-checkbox-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `MultiStateCheckboxBase.js`. The root class and its modifiers follow upstream's; the CSS stays hand-authored (ADR-067(c)).
- **React `index.ts` (source class REFERENCE).** It shares only the exported names with the compared upstream entry point.
- **Spec and stories.** Ultimate-authored.

The three MultiStateCheckbox source files left `known-missing.json` because they now have manifest entries. Per-file records are in `docs/architecture/provenance/react.json`.

### L0a Chip source disclosure

Ticket #203 (spec #167, ADR-098) brings Chip to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **`packages/uix-styles/src/chip/index.ts` (source class COPY, sub-label `adapted`).** Recovered from `@primeuix/styles` 2.0.3 `chip`. The `.p-chip*` selectors are renamed to `.u-chip*`. Every declaration and token is upstream's. The `.u-chip-label` rule is the one the earlier local copies carried and `@primeuix/styles` lacks.
- **Angular `chip.ts` and `chip-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `chip.ts` and `chipstyle.ts`. The `Bind` binding, the parent-instance provider, the `data-p` getter, the `p-disabled` class, the `removeIcon` input, the `removeicon` template and the host `display: none` are upstream's. `chipProps`, `styleClass`, the instance token and `TimesCircleIcon` are not carried.
- **React `chip.tsx` and `chip-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `Chip.js` and `ChipBase.js`. The `template` prop, the `removeIcon` prop, the root prop merge with `ptm('root')` and the class keys are upstream's. The hand-written CSS is replaced by the shared module. The remove payload and veto, and the imperative API, are not carried.
- **Vue `Chip.vue`, `BaseChip.ts` and `chip-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeVue `Chip.vue`, `BaseChip.vue` and `ChipStyle.js`. The slots, `ptmi('root')`, the `removeIcon` prop, `data-p` and the class keys are upstream's. The `icon` slot sits in a wrapper span, and the hand-ported CSS copy is replaced by the shared module.
- **Barrels (source class REFERENCE).** They share only the exported names with the compared upstream entry points.
- **Specs and stories.** The Chip specs and stories are Ultimate-authored.

No Chip source file was in `known-missing.json`. The existing manifest entries for the Chip files are updated, and one entry is added for the shared module. Per-file records are in `docs/architecture/provenance/ng.json`, `react.json`, `vue.json` and `uix-styles.json`.

### L0a ToggleSwitch source disclosure

Ticket #197 (spec #167, ADR-100) brings ToggleSwitch, and React's InputSwitch, to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **`packages/uix-styles/src/toggleswitch/index.ts` (source class COPY, sub-label `adapted`).** Recovered from `@primeuix/styles` 2.0.3 `toggleswitch`. The `.p-toggleswitch*` selectors are renamed to `.u-toggle-switch*`. Every declaration and token is upstream's, with `position: relative` on the root. `p-disabled` and `p-invalid` are kept unrenamed.
- **Angular `toggle-switch.ts` and `toggle-switch-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `toggleswitch.ts` and `toggleswitchstyle.ts`. The native input, the value pair, the input surface, the handle template, the data hooks, touched on blur, the change output and the `Bind` binding are upstream's. `styleClass`, the `size` input and the instance token are not carried.
- **React `input-switch.tsx` and `input-switch-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `InputSwitch.js` and `InputSwitchBase.js`. The controlled `checked`, the change event shape, the focus and blur callbacks, the aria and tabIndex wiring, `inputRef` and the imperative handle are upstream's. The root `role="checkbox"` wrapper and the tooltip props are not carried. The hand-written CSS is replaced by the shared module.
- **Vue `ToggleSwitch.vue`, `BaseToggleSwitch.ts` and `toggle-switch-style.ts` (source class COPY, sub-label `adapted`; the base factory is `reimplemented-with-reference`).** Compared with PrimeVue `ToggleSwitch.vue`, `BaseToggleSwitch.vue` and `ToggleSwitchStyle.js`. The input wiring, the slider and handle pair, the `handle` slot, the data hooks and the class keys are upstream's. The hand-ported CSS copy is replaced by the shared module, and `$pcToggleSwitch` is not carried.
- **Barrels (source class REFERENCE; the Angular barrel is `authored`).** They share only the exported names with the compared upstream entry points.
- **Specs and stories.** The ToggleSwitch and InputSwitch specs and stories are Ultimate-authored.

The ten ToggleSwitch and InputSwitch source files that were in `known-missing.json` (Angular 3, React 3, Vue 4) now have manifest entries and are removed from it, and one entry is added for the shared module. Per-file records are in `docs/architecture/provenance/ng.json`, `react.json`, `vue.json` and `uix-styles.json`.

### L0a Slider source disclosure

Ticket #198 (spec #167, ADR-101) brings Slider to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **`packages/uix-styles/src/slider/index.ts` (source class COPY, sub-label `adapted`).** Recovered from `@primeuix/styles` 2.0.3 `slider`. The `.p-slider*` selectors are renamed to `.u-slider*`. Every declaration and token is upstream's, with `position: absolute` added on the handle and the range, which Prime sets inline. `p-disabled` and `p-invalid` are kept unrenamed.
- **Angular `slider.ts` and `slider-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `slider.ts` and `sliderstyle.ts`. The handle and range markup, the `role=slider` handles with their value attributes, the name attributes, the tab stop that is removed when disabled, the touch handlers, the `inset-inline-start` placement, the step rule and the keyboard map are upstream's. `animate`, `styleClass`, `autofocus` and the instance token are not carried. The touch handler uses the absolute position as Ultimate's mouse handler does, where PrimeNG adds a delta from the touch start.
- **React `slider.tsx` and `slider-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `Slider.js` and `SliderBase.js`. The controlled value, the range handles, the touch identifier, the track click, the keyboard map and the aria wiring are upstream's. Placement uses `inset-inline-start` where PrimeReact uses `left`, and the tab stop is removed when disabled. The hand-written CSS is replaced by the shared module.
- **Vue `Slider.vue`, `BaseSlider.ts` and `slider-style.ts` (source class COPY, sub-label `adapted`; the base factory is `reimplemented-with-reference`).** Compared with PrimeVue `Slider.vue`, `BaseSlider.vue` and `SliderStyle.js`. The template, the touch handlers, the `inset-inline-start` placement, the name attributes and the cleanup on unmount are upstream's. The tab stop is removed when disabled, and `$pcSlider` is not carried. The hand-ported CSS copy is replaced by the shared module.
- **Barrels (source class REFERENCE; the Angular barrel is `authored`).** They share only the exported names with the compared upstream entry points.
- **Specs and stories.** The Slider specs and stories are Ultimate-authored.

The ten Slider source files that were in `known-missing.json` (Angular 3, React 3, Vue 4) now have manifest entries and are removed from it, and one entry is added for the shared module. Per-file records are in `docs/architecture/provenance/ng.json`, `react.json`, `vue.json` and `uix-styles.json`.

### L0a Rating source disclosure

Ticket #199 (spec #167, ADR-102) brings Rating to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **`packages/uix-styles/src/rating/index.ts` (source class COPY, sub-label `adapted`).** Recovered from `@primeuix/styles` 2.0.3 `rating`. The `.p-rating*` selectors are renamed to `.u-rating*`. Every declaration and token is upstream's, except the invalid icon stroke, which reads `form.field.invalid.border.color` because Aura defines no `rating.invalid.icon.color`. `p-focus-visible`, `p-disabled`, `p-readonly` and `p-invalid` are kept unrenamed.
- **`rating-icons.ts` in Angular, React and Vue (source class COPY, sub-label `adapted`).** The path data of the PrimeIcons `star` and `star-fill` glyphs, and `ban` in React, is copied verbatim from the pinned Prime icon sources and confirmed byte for byte. Only the path strings are carried; the icon components are not.
- **Angular `rating.ts` and `rating-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `rating.ts` and `ratingstyle.ts`. The option markup with the visually hidden native radio, the group name with its generated fallback, the wrapper click that moves focus to the radio, the `required`, `autofocus` and `aria-label` bindings, the native focus and blur events, the touched marking and the class resolver are upstream's. A native change only selects, the focus ring uses a pointer flag instead of `sourceCapabilities`, and `autofocus` targets one radio. `PrimeTemplate`, the locale labels and the instance token are not carried.
- **React `rating.tsx` and `rating-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `Rating.js` and `RatingBase.js`. The controlled value, the `role=radio` items with `aria-checked`, the keyboard map, the cancel item, the change event with its helpers and `target`, the root forwarding of other props, the icon props and `getElement` are upstream's. `cancel` defaults to `false`, the cancel item gets a role, a name and Space, clicking the selected star clears it, and the `tooltip` and the handle's `props` entry are not carried. The hand-written CSS is replaced by the shared module.
- **Vue `Rating.vue`, `BaseRating.ts` and `rating-style.ts` (source class COPY, sub-label `adapted`; the base factory is `reimplemented-with-reference`).** Compared with PrimeVue `Rating.vue`, `BaseRating.vue` and `RatingStyle.js`. The template, the icon slots with their scope, the group name, the wrapper click, the native focus and blur events and the class resolver are upstream's. A native change only selects, the value event stays `rate`, and `$pcRating` is not carried. The hand-ported CSS copy is replaced by the shared module.
- **Barrels (source class REFERENCE; the Angular barrel is `authored`).** They share only the exported names with the compared upstream entry points.
- **Specs and stories.** The Rating specs and stories are Ultimate-authored.

The ten Rating source files that were in `known-missing.json` (Angular 3, React 3, Vue 4) now have manifest entries and are removed from it. Entries are added for the three `rating-icons.ts` files and the shared module. Per-file records are in `docs/architecture/provenance/ng.json`, `react.json`, `vue.json` and `uix-styles.json`.

### L0a Knob source disclosure

Ticket #200 (spec #167, ADR-103) brings Knob to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **`packages/uix-styles/src/knob/index.ts` (source class COPY, sub-label `adapted`).** Recovered from `@primeuix/styles` 2.0.3 `knob`. The `.p-knob*` selectors and the `p-knob-dash-frame` keyframes are renamed to `u-knob*`. Every declaration and token is upstream's, and `test/knob.test.ts` compares the module with the pinned G3-A fixture. The G3-A fidelity test now treats `knob` as a shared-style key, as it does Avatar and Chip.
- **Angular `knob.ts` and `knob-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `knob.ts` and `knobstyle.ts`. The SVG with its arcs and geometry, the click, mouse and touch handlers, the Home, End and Page keys, the tab index, the accessible names, the `$dt()` colour defaults, the section bindings and the class resolver with `p-disabled` are upstream's. `invalid`, the function value template, the single-touch drag and the cleanup on destroy are added, and the arrow keys move by `step`. `styleClass`, the `name` and `required` attributes on the SVG elements and the instance token are not carried. The G3-A port this style file held is replaced by the shared module.
- **React `knob.tsx` and `knob-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `Knob.js` and `KnobBase.js`. The controlled value, the SVG with its arcs and geometry, the click, mouse and touch handlers, the keys, the tab index, the accessible names, the root `id`, `style` and `className`, the sections and the class resolver are upstream's. `invalid`, `unstyled`, the `text` section, the function value template, the root forwarding, the element ref, the latest-props drag with cleanup on unmount, the `step` arrow keys and the `readOnly` keyboard guard are added. The colour defaults are the Aura token variables. The `context` lookup, the `getElement` handle and the `name` attribute on the text are not carried. The hand-written CSS is replaced by the shared module.
- **Vue `Knob.vue`, `BaseKnob.ts` and `knob-style.ts` (source class COPY, sub-label `adapted`; the base factory is `reimplemented-with-reference`).** Compared with PrimeVue `Knob.vue`, `BaseKnob.vue` and `KnobStyle.js`. The template, the handlers, the keys, the tab index, the string or function value template, `ptmi('root')`, the sections, the `$dt()` colour defaults and the class resolver with `p-disabled` and `p-invalid` are upstream's. `invalid`, the single-touch drag measured against the SVG box, the cleanup on unmount and the keyboard `change` event are added. Forms registration and `$pcKnob` are not carried. The G3-A port this style file held is replaced by the shared module.
- **Barrels (source class REFERENCE; the Angular barrel is `authored`).** They share only the exported names with the compared upstream entry points.
- **Specs and stories.** The Knob specs and stories are Ultimate-authored.

The eight Knob source files that were in `known-missing.json` (Angular 2, React 3, Vue 3) now have manifest entries and are removed from it. The Angular and Vue style files had G3-A records, which are rewritten for this change, and the shared module gets one entry. Per-file records are in `docs/architecture/provenance/ng.json`, `react.json`, `vue.json` and `uix-styles.json`.

### L0a ColorPicker source disclosure

Ticket #206 (spec #167, ADR-104) brings ColorPicker to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **`packages/uix-styles/src/colorpicker/index.ts` (source class COPY, sub-label `adapted`).** Recovered from `@primeuix/styles` 2.0.3 `colorpicker`. The `.p-colorpicker*` selectors are renamed to `.u-color-picker*`; every declaration and token is upstream's, which a whitespace-normalised comparison with the pinned dist confirmed. `test/colorpicker.test.ts` checks the tokens, parts and selectors. `colorpicker` is not a G3-A fixture key, so the G3-A fidelity test is unchanged.
- **`packages/uix-utils/src/dom/helpers/ConnectedOverlayScrollHandler.ts` (source class COPY, sub-label `adapted`).** A TypeScript port of the identical PrimeNG `dom/connectedoverlayscrollhandler.ts` and PrimeVue `core/src/utils/ConnectedOverlayScrollHandler.js` classes, on the uix-utils `getScrollableParents`. It is exported from `dom/index.ts`, whose record changes from `unmodified` to `adapted` for that one export.
- **`packages/ng-core/src/overlay/overlay.ts` (record updated).** `UOverlay` also accepts PrimeNG's `appendTo` `'self'` and the `autoZIndex` and `baseZIndex` inputs.
- **Angular `color-picker.ts` and `color-picker-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `colorpicker.ts` and `colorpickerstyle.ts`. The input, the panel and its parts, inline mode, the formats with `#rrggbb` hex, the keys, the dismissal, the events, `show()`/`hide()`, the HSB maths, the sections and the class resolver are upstream's. The panel sits in `UOverlay` with the shared scroll handler and uix-motion instead of `p-overlay`. `UBind`, `U_PARENT_INSTANCE`, the input's ARIA, the single-touch drag and the cleanup on destroy are added. `styleClass`, the transition options, `overlayOptions`, `pcOverlay` and the instance token are not carried.
- **React `color-picker.tsx` and `color-picker-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `ColorPicker.js`, `ColorPickerPanel.js` and `ColorPickerBase.js`. The controlled value, the input and panel props, the formats with `rrggbb` hex, the keys, the dismissal and realignment, the change event with `target`, the ref handle, the HSB maths and the class resolver are upstream's. The panel uses the react-core overlay hooks, the shared scroll handler and uix-motion. `unstyled`, `pt` with PrimeReact's names as aliases, the input's ARIA, the single-touch drag, the drag guard on value updates and the cleanup on unmount are added. `tooltip`, `context`, the `props` ref entry and `p-inputtext` are not carried. The hand-written CSS is replaced by the shared module.
- **Vue `ColorPicker.vue`, `BaseColorPicker.ts` and `color-picker-style.ts` (source class COPY, sub-label `adapted`; the base factory is `reimplemented-with-reference`).** Compared with PrimeVue `ColorPicker.vue`, `BaseColorPicker.vue` and `ColorPickerStyle.js`. The template, the formats with `rrggbb` hex, the keys, the positioning, the dismissal, the events, `localHue`, the HSB maths, `ptmi('root')`, the sections with `overlay` beside `panel`, `overlayClass` and the class resolver with `p-invalid` are upstream's. The `originalEvent` field, the input's ARIA, the single-touch drag, the drag guard on model updates and the cleanup on unmount are added. `panelClass`, forms registration, the overlay event bus and the `transition` section are not carried.
- **Barrels (source class REFERENCE; the Angular barrel is `authored`).** They share only the exported names with the compared upstream entry points.
- **Specs and stories.** The ColorPicker, scroll-handler and `UOverlay` specs and the stories are Ultimate-authored.

The ten ColorPicker source files that were in `known-missing.json` (Angular 3, React 3, Vue 4) now have manifest entries and are removed from it. The shared module and the scroll handler get one entry each, and the uix-utils `dom/index.ts` and ng-core `UOverlay` records are updated. Per-file records are in `docs/architecture/provenance/ng.json`, `react.json`, `vue.json`, `uix-styles.json`, `uix-utils.json` and `ng-core.json`.

### L0a Mention source disclosure

Ticket #207 (spec #167, ADR-105) brings React Mention to parity with the pinned oracle PrimeReact 10.9.9. PrimeNG 21.1.9 and PrimeVue 4.5.5 ship no Mention, so Angular and Vue have none. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **React `mention.tsx` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeReact `Mention.js`. The trigger search, the panel opening on returned suggestions, the insertion with one field per trigger, the change event whose `target` is the textarea, `onSelect`, the keys, `autoHighlight`, the templates, the caret placement, the dismissal and realignment, `onShow` and `onHide`, the panel and input props, `value` and `defaultValue`, the focus, blur and input events, the state classes, the sections and the ref handle are upstream's. The textarea is `UInputTextarea`, and the panel uses the react-core overlay hooks, the uix-utils `getCursorOffset`, `scrollInView` and `ConnectedOverlayScrollHandler`, and uix-motion. `unstyled`, the combobox and listbox ARIA and the cleanup on unmount are added. `Ripple`, the `overlay-click` bus event, `context` and the `props` ref entry are not carried.
- **React `mention-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `MentionBase.js`. The structural rules and the class resolver are upstream's, renamed to `u-mention*`. The panel, list and item rules are the `@primeuix/styles` 2.0.3 `autocomplete` overlay, list and option declarations on the Aura `autocomplete` tokens, registered as an additional preset key (ADR-067 as amended by ADR-105). The module stays in `@ultimate/react` (ADR-082 exception), because no other framework has Mention.
- **`packages/uix-utils/src/dom/methods/getCursorOffset.ts` (record changes from `unmodified` to `adapted`).** The `@primeuix/utils` copy wrote the text before the caret into its measuring element through `innerHTML`. It now inserts text nodes and `br` elements, so typed markup creates no element, and it copies the input's box sizing, direction, font and letter spacing. This fixes a Prime defect (ADR-105, ruling D3).
- **`react-core` `component-base.ts` and `use-component-style.ts` (records updated).** Both take an optional `additionalPresetKeys` list, which registers only the theme variables of further Aura keys, as `vue-core`'s `registerComponentStyle` does.
- **Barrel (source class REFERENCE).** It shares only the exported names with PrimeReact's entry point.
- **Specs and stories.** The Mention, `getCursorOffset` and `additionalPresetKeys` specs and the stories are Ultimate-authored.

The three React Mention source files that were in `known-missing.json` now have manifest entries and are removed from it. The uix-utils `getCursorOffset` record and the two react-core records are updated. Per-file records are in `docs/architecture/provenance/react.json`, `uix-utils.json` and `react-core.json`.

### L0a Checkbox source disclosure

Ticket #195 (spec #167, ADR-106) brings Checkbox to parity across the three frameworks against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5, and adds the Vue CheckboxGroup. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **`packages/uix-styles/src/checkboxgroup/index.ts` (source class COPY, sub-label `adapted`).** Recovered from `@primeuix/styles` 2.0.3 `checkboxgroup`. The `.p-checkbox-group` selector is renamed to `.u-checkbox-group`; its one declaration is upstream's, and `test/checkboxgroup.test.ts` checks it. The existing shared `checkbox` module is unchanged and is now imported by React as well.
- **`packages/ng-core/src/icons/check-icon.ts` and `minus-icon.ts` (source class COPY, sub-label `adapted`).** The path data is copied verbatim from PrimeNG `CheckIcon` and `MinusIcon`. PrimeNG's attribute selector on a consumer `svg` becomes a `u-check-icon` or `u-minus-icon` element on `UBaseIcon`.
- **`packages/react-core/src/icons/render-icon.tsx` (source class REFERENCE, sub-label `reimplemented-with-reference`).** The part of PrimeReact `IconUtils.getJSXIcon` that Checkbox and Rating use, moved out of the React Rating component. The react-core `check-icon.tsx` record is updated: the icon now forwards other `svg` attributes and `spin`.
- **Angular `checkbox.ts` and `checkbox-style.ts` (source class COPY, sub-label `adapted`).** Compared side by side with PrimeNG `checkbox.ts` and `checkboxstyle.ts`. The template, the value modes with `contains` and `equals`, the indeterminate state, the inputs and outputs, `focus()`, the `#icon` template, the data attributes, the sections and the class resolver with PrimeNG's `.ng-invalid.ng-dirty` rule are upstream's. The native `indeterminate` property, `invalid` with `aria-invalid`, the binding of `autofocus`, `aria-hidden` on the icons and the restore of the native state after a change are added. `styleClass`, the `formControl` input, the selector aliases, `pTemplate` and the instance token are not carried, and the Ultimate-only `label` input is removed.
- **React `checkbox.tsx` and `checkbox-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `Checkbox.js` and `CheckboxBase.js`. The controlled value, the change event, the focus move after a change, the focus and blur callbacks, the ref handle, the `icon` prop, the input attributes, the data attributes, the sections and the class resolver are upstream's. The `tooltip` props (composition through `UTooltip`), `React.memo`, the `props` ref entry and the `focused` state are not carried. The hand-written CSS is replaced by the shared module. The React Rating record notes the move of `renderIcon` to react-core.
- **Vue `Checkbox.vue`, `BaseCheckbox.ts` and `checkbox-style.ts` (source class COPY, sub-label `adapted`; the base factory is `reimplemented-with-reference`).** Compared with PrimeVue `Checkbox.vue`, `BaseCheckbox.vue` and `CheckboxStyle.js`. The template, `ptmi('root')`, the `icon` slot, the value modes, the indeterminate state, the group context, the events and the class resolver are upstream's. The `Checkbox.vue` record changes from `reimplemented-with-reference` to `adapted`, because the file now follows PrimeVue's template and methods. Forms registration (`formField`, `$formName`, `$invalid`) is not carried (ADR-076).
- **Vue `CheckboxGroup.vue`, `BaseCheckboxGroup.ts`, `checkbox-group-style.ts` and the barrel (new).** Compared with PrimeVue `CheckboxGroup.vue`, `BaseCheckboxGroup.vue` and `CheckboxGroupStyle.js`. The component and the style file are `adapted`; the base factory and the barrel are `reimplemented-with-reference`.
- **Specs and stories.** The Checkbox, CheckboxGroup, icon and `renderIcon` specs and the stories are Ultimate-authored. The Angular spec record is rewritten for the new tests.

No Checkbox file was in `known-missing.json`, so it is unchanged. Eight entries are added and eleven records are rewritten or extended (Angular 3, React 3, react-core 2, Vue 3). Per-file records are in `docs/architecture/provenance/ng.json`, `ng-core.json`, `react.json`, `react-core.json`, `vue.json` and `uix-styles.json`.

### L0a RadioButton source disclosure

Ticket #196 (spec #167) brings RadioButton towards parity against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **`packages/uix-styles/src/radiobutton/index.ts` (source class COPY, sub-label `adapted`).** Taken from the `radiobutton` module of `@primeuix/styles` 2.0.3. The `.p-radiobutton*` selectors are renamed to `.u-radio-button*`; `.p-disabled`, `.p-invalid` and `.p-variant-filled` stay.
- **Angular `radio-button.ts` and `radio-button-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeNG `radiobutton.ts` and `radiobuttonstyle.ts`. The control is marked touched on blur, as upstream. Upstream's public `RadioControlRegistry` is replaced by a private, unexported `URadioSiblings` helper that only clears `checked` on same-`name` radios in the same form owner.
- **Vue `RadioButton.vue`, `BaseRadioButton.ts` and `radio-button-style.ts` (source class COPY, sub-label `adapted`; the base factory is `reimplemented-with-reference`).** Compared with PrimeVue `RadioButton.vue`, `BaseRadioButton.vue` and `RadioButtonStyle.js`. The RadioButtonGroup context is not ported; a file-private set of live radios clears the checked state of same-`name` radios in the same form owner.
- **React `radio-button.tsx` and `radio-button-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `RadioButton.js` and `RadioButtonBase.js`. The component keeps the controlled `checked`/`onChange` contract and adds `required`, `tabIndex`, `aria-*` on the input, `onFocus`/`onBlur`, root attributes, `variant`, `pt`/`ptOptions`/`unstyled` and the ref handle. The style module registers under the Aura `radiobutton` key (it was `radio-button`) and imports the shared CSS. `tooltip` is not ported and `binary` is not added.

The Angular, React and Vue RadioButton files move from `known-missing.json` to manifest entries.

### L0a Tag source disclosure

Ticket #204 (spec #167) brings Tag towards parity against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064).

- **`packages/uix-styles/src/tag/index.ts` (source class COPY, sub-label `adapted`).** Taken from the `tag` module of `@primeuix/styles` 2.0.3. The `.p-tag*` selectors are renamed to `.u-tag*`; the declarations are upstream's.
- **Angular `tag.ts` and `tag-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeNG `tag.ts` and `tagstyle.ts`. A custom icon is projected with the `tagIcon` attribute instead of upstream's icon template; the host, icon and label sections take `pt`; `severity="warning"` maps to the `warn` variant. The style module imports the shared CSS.
- **Vue `Tag.vue` and `tag-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeVue `Tag.vue` and `TagStyle.js`. The root binds `ptmi('root')`, so consumer `class`, `style` and attributes reach it; an `icon` slot replaces the icon prop's markup; the icon and label sections take `pt`; `severity="warning"` maps to `warn`. The style module imports the shared CSS.
- **React `tag.tsx` and `tag-style.ts` (source class COPY, sub-label `adapted`).** Compared with PrimeReact `Tag.js` and `TagBase.js`. The component adds root attributes and `style`, `severity="warning"`, and `pt`/`ptOptions` on the root, icon and label sections. `children` replace `value`, as in Angular and Vue (a recorded divergence from PrimeReact). The style module drops its hard-coded colours and imports the shared CSS.

### L0b AnimateOnScroll source disclosure

Ticket #247 (spec #167) closes the AnimateOnScroll option gaps against the pinned oracles PrimeNG 21.1.9 and PrimeVue 4.5.5. PrimeReact has no AnimateOnScroll. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064). No file is newly ported.

- **Angular `animate-on-scroll.ts`.** An explicit `threshold` of `0` now reaches the observer. PrimeNG's `this.threshold || 0.5` replaces it with `0.5`, so this is a recorded divergence. `NaN` still falls back to `0.5`.
- **Vue `animate-on-scroll.ts`.** An explicit `threshold` of `0` is kept, as in PrimeVue, and `NaN` falls back to `0.5`. The `.once` modifier is honored, as in PrimeVue; the `once` value option remains.
- **`packages/vue-core/src/directive/base-directive.ts`.** `DirectiveBinding` now carries Vue's `modifiers` to directive hooks.

### L0b BlockUI source disclosure

Ticket #248 (spec #167) closes the BlockUI Phase 4 gap rows against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache` (ADR-064). No file is newly ported. The frozen report `docs/architecture/research/phase4/batch5/blockui.md` is unchanged; this section records the reclassification.

- **Row 2 is C in all three frameworks (#346, supersedes the 2026-11-18 P ruling).** The full-screen mask is mounted on `body`, as in the oracles, so an ancestor with a transform no longer constrains it: Angular appends the element, Vue uses `Teleport` and React a portal. Vue and React server-render it in place and move it after mount. React remounts the mask content each time the mask moves (an initially blocked mount, and every `fullScreen` toggle while blocked), as PrimeReact does when its portal target changes. While a `<KeepAlive>` deactivates the Vue component, including one first mounted in an already deactivated view, the mask stays off `body` and the scroll lock is released; both return on activation. An Angular view detached by a `RouteReuseStrategy` would leave its mask on `body` (from reading the code, not tested). A mask with an Angular `target` stays in the target. Because only the mask moves, it no longer inherits a per-instance `dt` scope from the root: Angular puts the scope attribute on the mask too (PrimeNG moves the host, so its scope travels), while a Vue full-screen mask is not scoped, as in PrimeVue. Real-browser evidence is in each `packages/*/e2e/block-ui.spec.ts`.
- **Angular `block-ui.ts`.** Adds `target` (`UBlockableUI.getBlockableElement()`, throws if missing; the mask moves into the target and the target gets `position: relative`), `block()`, `unblock()`, `getElement()`, a mask content template (`#content`), a leave animation with an `animationend` listener and a 300 ms fallback, and `pt`. The mask z-index is set from a signal `viewChild`, which fixes the initial-block race. The host is not the mask; the mask is its own element.
- **React `block-ui.tsx`.** The ref is now an imperative handle (`block`, `unblock`, `getElement`), a breaking change from a DOM ref (no other usages). Adds `template`, `pt`/`ptOptions`, rest props to the root, the modal/overlay z-index with `baseZIndex`, focus blur/restore for `fullScreen`, and the same leave animation. `className` and `style` go to the root (PrimeReact sends them to the mask). The mask now uses `dt()` Aura tokens (ADR-067, ADR-078). Cleanup captures the mask element, so `clearZIndex` no longer runs against a null ref.
- **Vue `BlockUI.vue`.** `$attrs` now reach the root (`ptmi`), the mask follows internal state driven by both `blocked` and the methods, and the leave animation, focus handling, scroll lock and `baseZIndex` are added. PrimeVue's early-`animationend` defect, which leaves the mask behind, is not copied.
- **Rows 14-17** follow ADR-077 (`pt`, `ptOptions`) and ADR-085 (`unstyled` drops Ultimate's classes; `dt` is inherited from the base in Angular and Vue, and not applicable in React).
- **Recorded divergences from the oracles.** `baseZIndex` is added to the modal base (1100) in Angular, as in PrimeNG; React and Vue replace the base when it is set (`baseZIndex || base`), as PrimeReact and PrimeVue do. React uses the overlay bucket (1000) for a non-full-screen mask and Vue always uses the modal base. `onUnblocked` / `unblocked` fires after the mask is removed, as in PrimeReact and PrimeVue (changed by the #248 review follow-up). Vue restores focus after a full-screen block; PrimeVue 4.5.5 only blurs (ADR-111). Angular does not blur or restore focus for `fullScreen`. A full-screen mask combined with an Angular `target` is positioned inside the target (the document class is dropped). Vue's mask has no content slot; React (`template`) and Angular (`#content`) have one. React `className`/`style` target the root, so the mask is styled through `pt.mask`.
- **Row-by-row reclassification (ticket rows only).** Classes follow the frozen report: C = matches the pinned oracle or a recorded divergence, P = partial, N-A = not applicable (the oracle has no such feature), `—` = the row was not a Phase 4 P/M row for that framework and is unchanged. These are the implementer's reads; they have not been independently reviewed, and the frozen report stays the historical record. Unit evidence is in `packages/{ng,react,vue}/src/block-ui/block-ui.spec.*`; browser evidence is in `packages/{ng,react,vue}/e2e/block-ui.spec.ts`.

  | Row | Capability                                     | Angular | React        | Vue | Evidence                                                                                                                                                                                                                                                                     |
  | --- | ---------------------------------------------- | ------- | ------------ | --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | 1   | Mask over own region                           | —       | C            | —   | React `block-ui-style.ts` gives `.u-blockui-mask` `position: absolute`; unit test "own-region mask geometry"; browser test "own-region mask fills the container"                                                                                                             |
  | 2   | Full-screen mask                               | C       | C            | C   | #346: mounted on `body`. Browser test "a transformed ancestor does not constrain the full-screen mask" in all three e2e specs                                                                                                                                                |
  | 3   | `target`                                       | C       | N-A          | N-A | Angular unit tests "target (row 3)": mask moves into the target, `position: relative`, removed on unblock, throws without `getBlockableElement()`                                                                                                                            |
  | 4   | `autoZIndex` / `baseZIndex`                    | C       | C            | C   | Unit tests per framework (initial block, toggle off/on, cleared on removal, none without `autoZIndex`). Browser (Angular e2e): initial block and a toggle off/on. `baseZIndex` semantics differ (see divergences)                                                            |
  | 6   | `block()` / `unblock()` / `getElement()`       | C       | C            | C   | Unit tests "imperative API (row 6)"                                                                                                                                                                                                                                          |
  | 7   | Mask content template                          | C       | C            | N-A | Angular `#content` and React `template` unit tests; Vue has no slot, as in PrimeVue                                                                                                                                                                                          |
  | 8   | Enter/leave motion and `animationend` deferral | C       | C            | C   | Unit tests: removal on `animationend` and after the 300 ms fallback. No browser run of the motion itself                                                                                                                                                                     |
  | 10  | Focus handling when full-screen                | —       | C            | C   | Unit tests: blur on block, restore on unblock. Angular has none (the Phase 4 report marked it N-A)                                                                                                                                                                           |
  | 12  | Root `id`/class/style/attrs forwarding         | —       | P (accepted) | C   | Vue `$attrs` forward to the root (unit test). React forwards native attributes, but `className`/`style` go to the root; PrimeReact's `containerClassName`/`containerStyle` split is not implemented. Divergence accepted (see decisions below)                               |
  | 13  | Lifecycle/cleanup                              | C       | C            | —   | React captures the mask element for `clearZIndex` and releases the scroll lock on unmount (unit tests). Angular releases the scroll lock and z-index in `ngOnDestroy`; only the scroll lock is unit-tested                                                                   |
  | 14  | `pt`                                           | C       | C            | C   | Unit tests map `root` and `mask` sections                                                                                                                                                                                                                                    |
  | 15  | `ptOptions`                                    | C       | C            | C   | Shared base (ADR-077). Unit tests in all three frameworks check that `ptOptions.mergeProps` reaches the resolver                                                                                                                                                             |
  | 16  | `unstyled`                                     | C       | C            | C   | Unit tests: Ultimate's classes are dropped when unstyled (ADR-085)                                                                                                                                                                                                           |
  | 17  | `dt`                                           | C       | N-A          | C   | Angular and Vue inherit `dt` from the base (ADR-085). Unit tests check that a per-instance `dt` scopes the root with a `pc` attribute, and in Angular the full-screen mask too (#346). The Vue full-screen mask is outside the scope, as in PrimeVue. PrimeReact has no `dt` |
  | 18  | Aura token and preset key                      | —       | C            | —   | React `block-ui-style.ts` now reads `dt()` tokens (ADR-067, ADR-078); no dedicated test                                                                                                                                                                                      |

- **Decision (row 12, React).** The user accepted the divergence on 2026-12-15: `className` and `style` go to the root, `containerClassName`/`containerStyle` are not implemented, and the mask is styled through `pt.mask`. This keeps React aligned with the Angular and Vue root forwarding. Row 12 stays P for React as an accepted, recorded divergence.

- **Verification.** Unit specs: Angular 19, React 19, Vue 17 tests. Browser: new `packages/*/e2e/block-ui.spec.ts` (rows 1, 2, 4), run once locally under Node 24.15.0 in Chromium (React 4/4; Ng and Vue new specs passed), not yet CI-confirmed. The Angular browser z-index check covers the initial block and a toggle off/on. The Angular G3-B BlockUI baselines are unchanged and pass in CI. The 9 Vue G3-B BlockUI baselines (Default, Unblocked, FullScreen; chromium, firefox, webkit) were replaced with the images rendered by the CI Playwright container (run 49502318259, job `Playwright visual + a11y (vue, 3)`). The Vue story passes `style` on the component; the old root dropped it (`$attrs` were never bound), so the old baselines showed no 150px dashed box. The new ones show the box the story asks for, with the grey mask filling it. Local macOS runs of these snapshots differ from CI and are not authoritative.

### L0b Breadcrumb source disclosure

Ticket #249 (spec #167) closes the Breadcrumb Phase 4 gap rows against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004). The frozen report `docs/architecture/research/phase4/batch3/breadcrumb.md` is unchanged; this table records the reclassification.

- **Angular `breadcrumb.ts`.** Adds `pt`/`ptOptions` sections, `#item` and `#separator` templates, `target` on router links, routerLink extras, item `badge`/`tooltip`/`escape`/`title`/`tabindex`/`automationId`/`styleClass`/`style`, the default home SVG, and a `visibleModel` so hidden items leave no trailing separator. The extra item fields live on a new `UBreadcrumbItem extends UMenuItem` in `packages/ng/src/breadcrumb/breadcrumb.ts`, so the shared `UMenuItem` is unchanged.
- **React `breadcrumb.tsx`.** Adds `UBreadcrumbItem` (`target`, `className`, `style`, `template`), `separatorIcon`, class-icon strings, home marked current, `pt`/`ptOptions`/`unstyled`, root `id`/`style`/rest props, and the `{ getElement }` handle. `breadcrumb-style.ts` reads the Aura tokens.
- **Vue `Breadcrumb.vue`.** Adds the `separator`, `item` and `itemicon` slots, home `target`, `to`/`routerLink` with `$router.push`, function labels, `item.class`/`style`, `pt` sections and root attrs through `ptmi`. A named-route `to`/`routerLink` resolves its `href` through `$router.resolve` (#346).
- **Not done.** Angular `aria-current` on separators and hidden separators (N-A, the pinned source has none), React and Vue default home icon (N-A). Browser e2e specs were not added; the changed markup means G3-C1 snapshots need a CI check.
- **Row-by-row reclassification (ticket rows only).** Classes follow the frozen report: C = matches the pinned oracle or a recorded divergence, P = partial, N-A = not applicable, `—` = not a Phase 4 P/M row for that framework and unchanged.

  | Row | Capability                   | Angular | React | Vue | Evidence                                                                                                                                                                                                                                                                                                                                                              |
  | --- | ---------------------------- | ------- | ----- | --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | 4   | Item/home target             | C       | C     | C   | Ng: `[target]` on the router-link branch and `target` on plain links, home included. React: `target` on both links. Vue: `target` on the home link (items already had it). Unit tests per framework                                                                                                                                                                   |
  | 5   | Item icon                    | —       | C     | —   | React: a string icon is a class span (`<span class="u-breadcrumb-icon pi pi-home">`); a ReactNode icon is still wrapped in the icon span. Unit test "row 5"                                                                                                                                                                                                           |
  | 6   | Default home icon            | C       | N-A   | N-A | Ng: PrimeNG's home SVG when `home.icon` is unset (unit test). PrimeReact and PrimeVue render no default icon                                                                                                                                                                                                                                                          |
  | 7   | Current-page marking         | N-A     | C     | C   | Ng: `aria-current` stays an Ultimate extra (the pinned PrimeNG source has none). React: the home link is also marked. Vue: any item or home whose `to`, `routerLink` or `url` equals `window.location.pathname` is current, as PrimeVue's `isCurrentUrl`                                                                                                              |
  | 9   | Separator accessibility      | N-A     | C     | C   | Ng keeps `role="separator"` (the pinned PrimeNG source has no hidden separator). React and Vue wrap the glyph in `aria-hidden="true"` inside the `role="separator"` li                                                                                                                                                                                                |
  | 10  | Separator customization      | C       | C     | C   | Ng `#separator` template, React `separatorIcon` prop, Vue `separator` slot. Unit tests per framework                                                                                                                                                                                                                                                                  |
  | 11  | Item/home templates or slots | C       | C     | C   | Ng `#item` template (`$implicit` item, home included). React `item.template(item, options)`. Vue `item` and `itemicon` slots. Unit tests per framework                                                                                                                                                                                                                |
  | 12  | Router links                 | C       | N-A   | P   | Ng forwards `queryParams`, `fragment`, `queryParamsHandling`, `preserveFragment`, `skipLocationChange`, `replaceUrl`, `state` (new optional `UMenuItem` fields). PrimeReact has no router. Vue: PrimeVue has no router component either; `to`/`routerLink` resolves the href and navigates with `$router.push` when a router is installed, which is an Ultimate extra |
  | 14  | Visible filtering            | C       | C     | C   | Ng and Vue now compute the visible list first, so a hidden last item leaves no trailing separator and the current marking moves to the last visible item. React already filtered. Unit tests                                                                                                                                                                          |
  | 16  | Item extras                  | C       | N-A   | N-A | Ng: `tooltip`, `badge` (+ `badgeStyleClass`), `escape`, `title`, `tabindex`, `automationId`. PrimeReact and PrimeVue have none of these. The `pcBadge` passthrough reaches the badge (#346)                                                                                                                                                                           |
  | 17  | Item style/class             | C       | C     | C   | Ng `styleClass`/`style`, React `className`/`style`, Vue `class` on the item li (home li too). Unit tests                                                                                                                                                                                                                                                              |
  | 18  | Root style/id/rest           | C       | C     | C   | Ng: the host takes `id`/`class`/`style` natively (no `styleClass` input). React: `id`, `style` and rest props reach the nav. Vue: `$attrs` reach the nav through `ptmi`. Unit tests                                                                                                                                                                                   |
  | 19  | `pt`                         | C       | C     | C   | Sections: Ng `host`, `root`, `list`, `homeItem`, `item` (context `{item,index}`), `itemLink`, `itemIcon`, `itemLabel`, `separator`; React `root`, `menu`, `home`, `menuitem`, `action`, `icon`, `label`, `separator`; Vue as Ng plus `separatorIcon`; React also `separatorIcon`. Unit tests count the mapped elements                                                |
  | 20  | `unstyled`                   | C       | C     | C   | Unit tests: Ultimate's classes are dropped (ADR-085). React `separatorIcon` also takes `pt`                                                                                                                                                                                                                                                                           |
  | 21  | Aura tokens                  | —       | C     | —   | React `breadcrumb-style.ts` now reads the Aura `breadcrumb` and `disabled` tokens through `dt()` (ADR-067), mapped from the Angular/Vue css; no dedicated test. Default snapshots are unchanged only by design: the structural css is the same, so G3-C1 visual baselines may need a CI rebaseline                                                                    |
  | 22  | Ref / `getElement`           | —       | C     | —   | React: the ref is now the handle `{ getElement }` (breaking change from a DOM ref, as in #248). Unit test                                                                                                                                                                                                                                                             |
  | 23  | Label resolution             | —       | —     | C   | Vue: `label` may be a function (PrimeVue). Angular and React unchanged                                                                                                                                                                                                                                                                                                |
  | 25  | `ptOptions`                  | C       | C     | C   | Shared base (ADR-077). Unit tests check `mergeSections: false`                                                                                                                                                                                                                                                                                                        |
  | 26  | `dt`                         | C       | N-A   | C   | Inherited from the base (ADR-085). The unit tests only check that the prop is accepted, not that tokens are scoped (weak evidence). PrimeReact has no `dt`                                                                                                                                                                                                            |

### L0b Card source disclosure

Ticket #250 (spec #167) closes the Card Phase 4 gap rows against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004). The frozen report `docs/architecture/research/phase4/batch2/card.md` is unchanged; this section records the reclassification. Row numbers follow the report. Evidence is unit tests (`card-gaps.spec.*`) unless stated.

- **Angular `card.ts`.** Row 1–3: `#header`, `#title`, `#subtitle`, `#content` and `#footer` `<ng-template>` overrides, next to the existing `[card-header]`/`[card-footer]` slots (the `p-header`/`p-footer` facet selectors stay excluded). Row 1: an empty header or footer wrapper gets `display: contents` via `:empty` in the component `styles` (not `display: none`, which moves axe region findings off `#storybook-root`), so it adds no body gap. Row 4: `getBlockableElement()` returns the host, so the card implements `UBlockableUI` and works as a `UBlockUI` `target`. Row 5: native class, style and aria coexist with the root class, checked by test, including dynamic updates. Rows 7–10: `pt` sections, `ptOptions`, `unstyled` and `dt` are inherited from the base (ADR-077, ADR-085); tests cover them. The `dt` test only checks the input is accepted, not that tokens are scoped (weak evidence). The `ptOptions` test cannot show a difference without a global `pt` source, so it only shows the option is accepted (weak evidence).
- **React `card.tsx`.** Row 1–2: `header`, `title`, `subTitle` and `footer` accept a render function that receives the props. Row 5: `UCardProps` extends the div attributes (without `title`/`children`), so `id`, `style`, `aria-*`, `data-*` and events reach the root. Row 6: `.u-card-header img { width: 100% }` in `card-style.ts`; unit test checks the rule, no browser run. Rows 7–9: `pt` receives the full props, `ptOptions` is honoured, and `unstyled` is wired to `useComponentBase`. Row 11: `card-style.ts` reads the Aura `card` tokens through `dt()` (ADR-067), replacing the hard-coded `--u-card-*` values.
- **Vue `Card.vue`.** Rows 5, 7–10 were already met by the inherited base and `ptmi('root')`; `card-gaps.spec.ts` adds the evidence for every `pt` section, root attributes, `unstyled` and `dt`. The `dt` and `ptOptions` evidence is weak in the same way as Angular. No source change.
- **Browser checks.** `packages/react/e2e/card.spec.ts` (header image fills the header width, row 6) and `packages/ng/e2e/card.spec.ts` (a `UBlockUI` target mask covers the card, row 4; empty header and footer wrappers are not displayed, row 1) ran in Chromium and passed, against the new stories `HeaderImage`, `BlockedTarget` and `EmptyRegions`. Firefox and WebKit were not run, and no visual baselines were added. The hiding rule sits in the component `styles`, not in `card-style.ts`, because `packages/themes/test/g3b-upstream-fidelity.test.ts` pins that file to the audited upstream css. The `dt` and `ptOptions` unit evidence stays weak.

### L0b DataScroller source disclosure

Ticket #252 (spec #167) closes the React DataScroller Phase 4 gap rows against the pinned PrimeReact 10.9.9 oracle. No Prime package is a dependency (ADR-004). The frozen report `docs/architecture/research/phase4/batch1/datascroller.md` is unchanged; this section records the reclassification. Row numbers follow the report. Angular and Vue had no partial or missing rows, so no source changed there. Evidence is unit tests in `packages/react/src/data-scroller/data-scroller.spec.tsx` unless stated.

- **React `data-scroller.tsx`.** Row 3: replacing `value` restarts at the first window in eager mode (lazy mode is owned by the host's `onLazyLoad` and is not reset). Row 5: the window threshold uses the largest of the body and documentElement scroll, offset and client heights, as PrimeReact does. Rows 6, 12, 14: the content element (not the root) scrolls with `scrollHeight` as its max height; header and footer are siblings outside it; items render in a `ul`/`li` list and the empty message is an `li`. Row 10: the ref adds `getElement()`, `getContent()` and `props` to `load()`/`reset()`. Row 11: `itemTemplate` is optional and the raw item renders without it; objects without a template are not supported (same as PrimeReact). Row 13: the empty message follows the rendered rows and accepts a function that receives the props; the fallback stays the English "No records found" because Ultimate has no translation source (ADR-056). Row 15: the props extend the div attributes, so `id`, `style`, `aria-*`, `data-*` and events reach the root. Rows 16, 17, 22: `pt` sections (root, header, content, list, item, emptyMessage, footer), `ptOptions` and `unstyled` follow the Card pattern (ADR-077, ADR-085). `ptOptions.mergeProps` replaces the merger (unit test asserts the function is called and its result reaches the root); `mergeSections` has no observable effect today because no React component sets a global `pt`, so it is not exercised. The eager first window is rendered on the first render, so server output and the first paint show items instead of the empty message. When `value` arrives after mount, the empty message shows for one commit before the effect fills the first window (same as PrimeReact); a unit test pins that commit sequence (#346). The window threshold subtracts `document.documentElement.clientHeight`, as PrimeReact does. An empty or falsy `emptyMessage` falls back to the English text.
- **Reference defect not copied.** PrimeReact leaves the window scroll listener attached when `loader` turns on; the effect here removes it (unit test counts add and remove calls).
- **Style.** `data-scroller-style.ts` loses the `u-data-scroller-inline` root modifier; `u-data-scroller-content` carries the overflow. The empty-message colour keeps the pre-existing `--u-data-scroller-empty-color` fallback; moving it to Aura tokens is not part of this ticket.
- **Browser checks.** `packages/react/e2e/data-scroller.spec.ts` ran in Chromium and passed: the inline content scrolls while header and footer keep their position (rows 6, 12), and scrolling the window to the bottom loads the next window (row 5, behaviour only). Row 5's geometry difference between body and documentElement is covered by the jsdom test, not a browser test. Firefox and WebKit were not run, and no visual baselines were added.
- **Metadata.** The record added by #289 is refreshed for the new React surface, including `pt`, `ptOptions`, `unstyled`, the empty-message render function and semantic list roles. Its generated API page, Skill and LLM context are updated; the record count is unchanged.
- **Not done here.** The component has no file-level manifest entry in `docs/architecture/provenance/react.json` (existing GAP-094 gap).

### L0b Chart source disclosure

Ticket #251 (spec #167) closes the Chart Phase 4 gap rows against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004). The frozen report `docs/architecture/research/phase4/batch7/chart.md` is unchanged; this section records the reclassification, and ADR-109 records the rulings. Row numbers follow the report. Evidence is unit tests (`chart.spec.*`, `chart-gaps.spec.*`) with a fake Chart.js, plus real-browser checks in Chromium, Firefox and WebKit (`packages/{ng,react,vue}/e2e/chart.spec.ts`) unless stated.

- **Angular `chart.ts`.** New component. Rows 1 to 9, 11 to 16: canvas, `type`, `data`, `options`, `plugins`, string `width`/`height`, `responsive`, `ariaLabel`/`ariaLabelledBy` on a `role="img"` canvas, `onDataSelect` with `{ originalEvent, element, dataset }`, `refresh`, `reinit`, the public `chart` and `getCanvas`/`getBase64Image`. `chart.js/auto` is loaded lazily through `U_CHART_LOADER` (Prime imports it statically) with a guard for destroy and for a newer init. Rows 19 and 20: `pt` sections `host`, `root`, `canvas` through `UBind`.
- **React `chart.tsx`.** New component. Rows 1 to 8, 11, 14 to 16: the same canvas, props and reinitialisation, with `ariaLabel` falling back to `options.plugins.title.text`. Row 17: `getElement` on the ref handle. The PrimeReact script-tag global fallback (#3059) is not ported.
- **Vue `Chart.vue`.** New component. Rows 1 to 12 and 14 to 16 (row 13 is omitted, I): the same canvas, props, `select` and `loaded` (only with a real instance), and `getCanvas`, `getChart`, `getBase64Image`, `refresh`, `reinit`. Prime Vue leaks the chart when the import settles after unmount; this one does not.
- **Options.** `options` is cloned and never mutated, in all three frameworks. `type`, `data`, `options` and `plugins` all reinitialise.
- **Missing peer.** One tested error names the `chart.js` peer and the install command.

  | Row | Item                | Ng  | React | Vue | Note                                                                                                                         |
  | --- | ------------------- | --- | ----- | --- | ---------------------------------------------------------------------------------------------------------------------------- |
  | 01  | Canvas              | C   | C     | C   | Real Chromium: the canvas is painted                                                                                         |
  | 02  | `type`              | C   | C     | C   |                                                                                                                              |
  | 03  | `data`              | C   | C     | C   | Reinitialises on change; Vue watches deeply                                                                                  |
  | 04  | `options`           | C   | C     | C   | Cloned, never mutated                                                                                                        |
  | 05  | `plugins`           | C   | C     | C   | Reinitialises on change                                                                                                      |
  | 06  | Width and height    | C   | C     | C   | Angular strings, Vue numbers (300 and 150)                                                                                   |
  | 07  | Responsive          | C   | C     | C   | Angular sets `maintainAspectRatio: false` on a copy when a size is set, unless the consumer set it; real-browser resize test |
  | 08  | Accessibility       | C   | C     | C   | `role="img"` by default; Angular and Vue also `ariaLabelledBy`                                                               |
  | 09  | Select callback     | C   | N     | C   | React has none (D-5); consumers read the chart through the ref                                                               |
  | 10  | `loaded`            | N   | N     | C   | Angular and React have none in Prime or here                                                                                 |
  | 11  | `refresh`           | C   | C     | C   |                                                                                                                              |
  | 12  | `reinit`            | C   | N     | C   | React reinitialises through prop changes                                                                                     |
  | 13  | `generateLegend`    | I   | I     | I   | Omitted: absent from Chart.js 4 (D-1, ADR-109)                                                                               |
  | 14  | Chart instance      | C   | C     | C   | Angular `chart`; React and Vue `getChart`                                                                                    |
  | 15  | Canvas accessor     | C   | C     | C   |                                                                                                                              |
  | 16  | `getBase64Image`    | C   | C     | C   |                                                                                                                              |
  | 17  | `getElement`        | N   | C     | N   | React only                                                                                                                   |
  | 18  | Slots               | N   | N     | N   | Chart has no slots                                                                                                           |
  | 19  | `pt`                | C   | C     | C   | Sections `host`, `root`, `canvas` in Angular; `root`, `canvas` in React and Vue                                              |
  | 20  | `ptOptions`         | P   | P     | P   | Stays P until the global `pt` source exists (ADR-080); `chart-gaps.spec.*`                                                   |
  | 21  | `unstyled`          | C   | C     | C   | Inherited from the base; covered by `chart-gaps.spec.*`                                                                      |
  | 22  | `dt`                | C   | N     | C   | Inherited from the base; covered by `chart-gaps.spec.*`. PrimeReact has no `dt`                                              |
  | 23  | Aura tokens and CSS | N-A | N-A   | N-A | Prime ships no Chart CSS or tokens; no `uix-styles/chart` module (A1-b, ADR-109)                                             |

- **Size.** The size gate measures the wrapper only (D-4). Built output: React 3.3 KB raw (1.3 KB gzip), Vue 5.1 KB (1.8 KB), Angular 11.8 KB (3.4 KB); none contains `chart.js` or `@kurkle/color`. The `chart.js/auto` cost (219 KB raw, 75 KB gzip, 65 KB brotli) is a consumer cost. `size:validate` is red on this branch for `ng-core`, `react-core`, `react`, `uix-styled` and `vue-core`, which Chart does not cause: with the Chart export removed from each barrel and rebuilt, the barrel gzip was React 102,784 B against 103,634 B with Chart (about +850 B) and Vue 152,705 B against 153,767 B (about +1,062 B). React is already +15.2% over its 87.16 KB baseline without Chart (threshold 15%), and Vue passes either way.
- **Accessibility.** The axe scans of the line, bar and pie stories in all three frameworks show only the Storybook shell findings; 27 environmental rows were added to `ACCESSIBILITY_BASELINE.md` (`2f7b9aca`).
- **Not run.** A rendered comparison against Prime (none is possible for a canvas); `PARITY_PLAYBOOK.md` has no Chart entry. The root-class change from Prime's `p-chart` to `u-chart` is recorded in ADR-109.

### L0b DeferredContent source disclosure

Ticket #253 (spec #167) closes the React and Vue DeferredContent Phase 4 gap rows against the pinned oracles PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004). The frozen report `docs/architecture/research/phase4/batch5/deferredcontent.md` is unchanged; this section records the reclassification. Row numbers follow the report. Angular has no DeferredContent (PrimeNG 21.1.9 removed it), so no source changed there. Evidence is unit tests in `packages/react/src/deferred-content/deferred-content.spec.tsx` and `packages/vue/src/deferred-content/deferred-content.spec.ts` unless stated.

- **Row 2 (trigger).** Both components drop `IntersectionObserver` and use Prime's rule: check on mount, then on each window `scroll` until it fires, and load once `document.documentElement.clientHeight >= root.getBoundingClientRect().top`. A root already above the viewport loads at once; a scroll inside a nested scroller does not trigger. Parity (Q1) was chosen over keeping `IntersectionObserver`, so no ADR is needed. `onLoad` and `load` carry no payload, as in both Prime sources (they call `load()` with no argument); PrimeReact types `onLoad` as `(event: React.SyntheticEvent)` but never passes one, and Ultimate types it `() => void`. React `pt` functions receive `state: { loaded }` as in PrimeReact. The listener is removed after the load and on unmount (tests count the calls).
- **React `deferred-content.tsx`.** Row 6: `UDeferredContentProps` extends the div attributes (without `children` and `onLoad`), and they reach the root through `useMergeProps`. Row 7: the component is a `forwardRef`; the handle is `getElement()` and `props`, as in PrimeReact. Rows 8 and 9: `pt` and `ptOptions` through `createPassThrough` (ADR-077), section `root`. Rows 10 and 11 stay N in the Phase 4 classification: Prime has no stylesheet and no per-instance `dt`. `unstyled` is nevertheless accepted and wired to `useComponentBase` with an empty style module (ADR-085), so the Vue and React APIs match; it changes nothing. There is no `dt` prop in React (ADR-085 keeps React `dt` at N).
- **Vue `DeferredContent.vue`.** Row 6: the root binds `ptmi('root')`, which forwards `$attrs`. Rows 8 and 9: `pt` and `ptOptions` come from the base component (ADR-077). Rows 10 and 11: the component now extends `createBaseComponent` (new `BaseDeferredContent.ts`, empty style module because Prime ships none), so `unstyled` and `dt` are inherited as ADR-085 defines; there are no classes or tokens for them to act on.
- **Weak evidence.** The `ptOptions` tests (React and Vue) cannot fail on `mergeSections`, because the component has no base class to merge against and no global `pt` is set. The Vue `unstyled` and `dt` test only checks that the props are accepted and not leaked to the DOM; with an empty style module there is no class or token for them to act on.
- **Reference defect not copied.** `DeferredContentBase.js` declares `onload` in lower case; the `onLoad` prop is the one used.
- **Metadata.** The record added by #289 is refreshed (`metadataVersion` 2, React `pt` and `ptOptions`, `style.componentName` `deferred-content`); `validate`, `drift:check` and the generated API page, Skill and LLM context are updated. The record count is unchanged.
- **Browser checks.** `packages/react/e2e/deferred-content.spec.ts` ran in Chromium and passed: the content loads when a window scroll brings the root to the viewport, loads for a root already above it, and does not load from a nested scroller scroll. Firefox and WebKit were not run, no Vue browser run was made, and no visual baselines were added.
- **Not done here.** Row 9 (`ptOptions`) stays P until a global `pt` source exists (ADR-080).

### L0b Skeleton source disclosure

Ticket #269 ([Skeleton](https://github.com/majedsiefalnasr/ultimate-packages/issues/269)) closes the Phase 4 Skeleton rows. The report is unchanged; current-source results: Angular row 8 was already complete, and Angular and Vue rows 13 and 14 were already complete through the base classes (Stage 1, A5).

- Angular, React and Vue gained `pt`/`ptOptions` on the root; React and Vue forward native root attributes; React gained `unstyled`.
- Angular now drops the inline sizing when `unstyled`, as PrimeNG 21.1.9 does. React and Vue keep it, as PrimeReact and PrimeVue do.
- The structural CSS moved to `@ultimate/uix-styles/skeleton` (ADR-082), so React now uses the Aura `skeleton.*` tokens instead of fixed colors.
- Row 12 (`ptOptions`) is forwarded and stays P until a global `pt` source exists (ADR-080).
- React merges a `pt` style inside the component, because `useMergeProps` replaces `style`; React renders no `children`.

#### Source comparison (ADR-064)

Comparison against the pinned archives (`primeng-21.1.9`, `primereact-10.9.9`, `primevue-4.5.5`, and `@primeuix/styles` 2.0.3).

| Ultimate file                                   | Source class | Comparison                                                                                                                                                                                                         |
| ----------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `packages/ng/src/skeleton/skeleton.ts`          | COPY         | Keeps `packages/primeng/src/skeleton/skeleton.ts` empty template, host bindings, inputs, `containerStyle` branching and `ptms` call; rewritten with signal inputs (`styleClass`, `data-p` and the module omitted). |
| `packages/react/src/skeleton/skeleton.tsx`      | COPY         | Keeps the sizing branch and `aria-hidden` div of `components/lib/skeleton/Skeleton.js`. Adds `{ style: rootStyle, children: undefined }` after `ptm('root')` in `mergeProps`.                                      |
| `packages/react/src/skeleton/skeleton-style.ts` | REFERENCE    | Shares only the class-name facts of `components/lib/skeleton/SkeletonBase.js`; the CSS comes from `@ultimate/uix-styles/skeleton` (ADR-082).                                                                       |
| `packages/vue/src/skeleton/Skeleton.vue`        | COPY         | Keeps `packages/primevue/src/skeleton/Skeleton.vue` single div, `inheritAttrs: false`, `ptmi('root')` and `containerStyle`; drops `data-p` and `styleClass`.                                                       |
| `packages/vue/src/skeleton/BaseSkeleton.ts`     | COPY         | Keeps the props and defaults of `packages/primevue/src/skeleton/BaseSkeleton.vue` in a factory on `createBaseComponent`.                                                                                           |
| `packages/uix-styles/src/skeleton/index.ts`     | COPY         | `@primeuix/styles` 2.0.3 `src/skeleton/index.ts` rules with selectors adapted to Ultimate's DOM (`packages/themes/test/utils/g3a-port.mjs`).                                                                       |

### L0b Divider source disclosure

Ticket #254 (spec #167) closes the Divider Phase 4 gap rows against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004). The frozen report `docs/architecture/research/phase4/batch1/divider.md` is unchanged; this section records the reclassification. Row numbers follow the report. The Prime source was re-read at `.vendor-extracted/{ng,react,vue}/divider` and `@primeuix/styles` 2.0.3 before any change.

- **Rows 3 and 4 (`type`, `align`), all three frameworks.** Implemented for Prime parity (Q1). The "smaller surface" comments in the three sources were not an approved exclusion and are removed. `type` defaults to `solid` and adds `u-divider-<type>`; `align` adds `u-divider-left/center/right/top/bottom` with Prime's class rule, and the label position comes from the same inline `justify-content`/`align-items` Prime sets (`dividerRootStyle` in each `divider-style.ts`). Vertical default is centred. A `data-p` attribute is set as in Prime (`align layout type`).
- **Styles (React rows 8 and 9; ng/Vue style fidelity).** The three style modules now carry the same 14 `@primeuix/styles` groups, including the dashed/dotted rules and the `:dir(rtl)` rule; groups 8-14 (tags FX-B3 and FX-B4) are no longer omitted in `packages/themes/test/utils/g3b-port.mjs` (`COUNTS.divider` 14/14/14, `TOTALS` 83 ported / 6 omitted), and the two inline-role rules are gone because the inline style now sets the position. React moved from hard-coded values to the `dt()` token CSS the other two use. The vertical-dotted selector defect in `DividerBase.js:103` was not copied; the vertical dotted rule uses the vertical selector.
- **Row 5 (React content).** The content wrapper is always rendered, as in Prime. Angular always rendered it; Vue keeps its `v-if` on the default slot, as in PrimeVue.
- **Row 7 (class/style/native attributes).** React forwards `className`, `style` and native div attributes to the root through `useMergeProps`. Vue binds `ptmi('root')`, which forwards `$attrs`. Angular was already complete. The deprecated PrimeNG `styleClass` input is not ported; the native `class` attribute does the same.
- **Rows 10, 11, 12 and 14 (`pt`, `unstyled`, `dt`, `ptOptions`).** Angular uses the `UBind` host directive with `ptms(["host", "root"])` and `ptm('content')`; `unstyled`, `dt`, `pt` and `ptOptions` come from `UBaseComponent` (ADR-077, ADR-085). Vue binds `ptmi('root')` and `ptm('content')` and inherits `unstyled` and `dt` from the base component. React adds `unstyled`, `pt` and `ptOptions` (sections `root`, `content`) through `createPassThrough`; React has no per-instance `dt` (ADR-085), so row 12 does not apply there.
- **Evidence.** Unit tests in `packages/ng/src/divider/divider.spec.ts`, `packages/react/src/divider/divider.spec.tsx` and `packages/vue/src/divider/divider.spec.ts`; the themes fidelity test `g3b-upstream-fidelity.test.ts`; and real-browser checks in `packages/{ng,react,vue}/e2e/divider.spec.ts` (Chromium only) for the rule style, the label position on both axes, and label centering. The unit tests were written with the code and can share its mistakes; the browser checks are the independent evidence for rows 3, 4 and 8.
- **Metadata.** The Divider record is refreshed (`metadataVersion` 2: `type`, `align`, and for React `unstyled`, `pt`, `ptOptions`); `validate`, `drift:check`, the generated API pages, Skill and LLM context are updated. The record count is unchanged.
- **Not done here.** Firefox and WebKit were not run. The existing Ng and Vue Divider Aura visual baselines were not regenerated (they are Docker-generated, and the default look is unchanged), and no React visual baseline exists; React's look now follows the shared token CSS, so a first baseline is still open. The provenance manifests `docs/architecture/provenance/{ng,react,vue}.json` were updated for the six Divider source and style entries.

### L0b Fluid source disclosure

Ticket #256 (spec #167) addresses the Fluid Phase 4 gap rows against the pinned oracles PrimeNG 21.1.9 and PrimeVue 4.5.5 (PrimeReact has no Fluid). No Prime package is a dependency (ADR-004). The frozen report `docs/architecture/research/phase4/batch7/fluid.md` is unchanged; this section records the reclassification. Row numbers follow the report.

- **Angular `packages/ng/src/fluid/fluid.ts` (rows 4–7).** Rewritten to extend `UBaseComponent` with the `UBind` host directive, providing both `U_FLUID_ANCESTOR` (`useValue: true`) and `U_PARENT_INSTANCE` (`useExisting: UFluid`). `host` binds `[class]="cx('root')"` (`u-fluid` via `fluidStyleModule`), and `ngAfterViewChecked()` forwards `ptms(["host", "root"])` through `UBind`. This closes `pt`, `unstyled`, and per-instance `dt`; row 5 (`ptOptions`) remains P under ADR-080.
- **Vue `packages/vue/src/fluid/` (rows 1–7).** Added `fluid-style.ts`, `BaseFluid.ts`, `Fluid.vue`, `index.ts`, `fluid.spec.ts` and `fluid.stories.ts`, plus `packages/vue/e2e/fluid.spec.ts`; exported `./fluid` from `packages/vue/src/index.ts`, `packages/vue/package.json` and `packages/vue/tsup.config.ts`. `Fluid.vue` renders `<div :class="cx('root')" v-bind="ptmi('root')"><slot /></div>` with `inheritAttrs: false`. `BaseFluid.ts` extends `createBaseComponent({ componentName: "fluid", styleModule: fluidStyleModule })` and provides `pcFluid: this` (matching Ultimate Vue consumers' injection key rather than upstream PrimeVue's `$pcFluid`; `$parentInstance` is already provided by `@ultimate/vue-core`). This closes the wrapper root, ambient fluid provision (and resolves the Vue Fluid dependency noted in ADR-086 item 8), forwarded class/style/native attributes, `pt`, `unstyled`, and per-instance `dt`; row 5 (`ptOptions`) remains P under ADR-080.
- **Root CSS hook.** Neither PrimeNG nor PrimeVue ships a CSS rule for `.u-fluid` / `.p-fluid`; the class is a root hook only. Full-width layout on descendant controls comes from each consumer's own fluid class (`u-inputtext-fluid`, `u-textarea-fluid`, `u-button-fluid`, etc.). `packages/vue/e2e/fluid.spec.ts` verifies in Chromium that InputText and Button inside the wrapper match its width while an outside InputText remains non-fluid. The existing Angular e2e still uses a button with explicit `width:100%`, so it does not independently verify ambient-control CSS width.
- **Evidence.** Unit tests in `packages/ng/src/fluid/fluid.spec.ts` (8 tests) and `packages/vue/src/fluid/fluid.spec.ts` (10 tests); Vue real-browser check in `packages/vue/e2e/fluid.spec.ts` (Chromium). The `ptOptions` tests prove a custom `mergeProps` function changes rendered attributes, but global merging remains unavailable (ADR-080). Current classification across all eight rows: Angular and Vue each C=6, P=1 (row 5), N=1 (row 8); React N=8. The remaining global PT dependency is outside #256.
- **Metadata.** The Fluid record is refreshed (`metadataVersion` 2: added `vue` package and API, updated `packages/component-metadata/scripts/source-map.json`, generated `packages/vue/src/fluid/fluid.api.mdx`, updated expected API page count from 269 to 270). `docs/architecture/provenance/{ng,vue}.json` were updated for the Angular and Vue Fluid entries.
- **Inventory.** Regenerated the Angular feedback scope with `scripts/inventory/pilot.mjs`; updated the Fluid surface, source anchors and generated API-page dispositions in `scripts/inventory/angular-feedback.json` and `docs/inventory/angular-feedback/angular.fluid.md` (plus scope count assertions in `scripts/inventory/angular-feedback.test.mjs`). Regenerated the package coverage scope with the same tool, registered Vue Fluid to live ticket #256, and recorded the already-open Chart families against ticket #251 in `scripts/inventory/package-coverage.json` and `docs/inventory/packages/`.
- **Not done locally.** Firefox and WebKit were not run locally and no visual baselines were added. React has no Fluid component in PrimeReact (all N).

#### Fluid source comparison

ADR-064 evidence for the seven new Vue entries in #256. All eight archives matched their SHA-256 values in `checksums.json`. The comparison used PrimeVue 4.5.5 `packages/primevue/src/fluid/` unless otherwise noted. The search for tests and stories covered `**/fluid/`, `**/fluid.spec.*`, `**/fluid.test.*` and `**/fluid.stories.*` across the pinned archives.

| Ultimate file under `packages/vue/` | Source class | Comparison                                                                                                                                                                                                            |
| ----------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/fluid/Fluid.vue`               | COPY         | `Fluid.vue` retains the root div, `cx('root')`, `ptmi('root')`, default slot and `inheritAttrs: false`. Ultimate renames the component and extends the local factory result.                                          |
| `src/fluid/BaseFluid.ts`            | REFERENCE    | `BaseFluid.vue` supplies the ancestor contract. Ultimate uses a `defineComponent` factory, configures the base with the style module and provides `pcFluid`; the core mixin supplies `$parentInstance`.               |
| `src/fluid/fluid-style.ts`          | REFERENCE    | `style/FluidStyle.js` defines only a root class. Ultimate uses `u-fluid` and an empty CSS string in a `StyleModule`, not the `BaseStyle.extend` implementation.                                                       |
| `src/fluid/index.ts`                | REFERENCE    | `package.json` points to `Fluid.vue` and `Fluid.d.ts`. Ultimate exposes the component as `UFluid` and adds its own `createBaseFluid` factory export.                                                                  |
| `src/fluid/fluid.spec.ts`           | ORIGINAL     | No PrimeVue Fluid unit suite. The same-named `packages/primeng/src/fluid/fluid.spec.ts` uses Angular TestBed, not a Vue counterpart. Ultimate mounts Vue controls and checks injection, attributes and scoped styles. |
| `src/fluid/fluid.stories.ts`        | ORIGINAL     | No Fluid Storybook story. PrimeVue `apps/showcase/doc/fluid/BasicDoc.vue` illustrates InputText variants; Ultimate pairs InputText and Button in a non-stretching grid with a separate outside control.               |
| `e2e/fluid.spec.ts`                 | ORIGINAL     | No Fluid browser spec. Ultimate measures the rendered widths in its own `src/fluid/fluid.stories.ts` via Playwright.                                                                                                  |

### L0b FocusTrap source disclosure

Ticket #257 (spec #167) closes the Angular, React and Vue FocusTrap Realignment Phase 4 gap rows against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004). The frozen report `docs/architecture/research/phase4/batch7/focustrap.md` is unchanged; this section records the reclassification. Row numbers follow the report.

- **Angular `packages/ng-core/src/focus-trap/focus-trap.ts` (rows 1 and 2).** `UFocusTrap` keeps its `keydown.tab`/`keydown.shift.tab` host listeners (wrapping between first and last focusable descendants using `NON_SENTINEL_SELECTOR` to exclude sentinels) and now implements `OnInit`/`OnChanges`/`OnDestroy` to create and remove two hidden focusable sentinel `<span>` elements (`u-hidden-accessible u-hidden-focusable`, `data-u-hidden-focusable="true"`, `tabIndex=0`, `role="presentation"`, `aria-hidden="true"`). Focus arriving on the first sentinel from outside (or from the last sentinel) redirects to the first focusable descendant; focus from inside redirects to the last (and the last sentinel mirrors this). Setting `uFocusTrapDisabled` removes the sentinels and skips redirects and Tab wrapping. Sentinel creation is browser-only, idempotent across `ngOnChanges`/`ngOnInit`, and registers the shared hidden-accessible CSS in the injected document.
- **React `packages/react-core/src/focus-trap/focus-trap.tsx` (rows 2, 6 and 8).** `FocusTrap` uses `React.forwardRef<FocusTrapHandle, FocusTrapProps>` and `useImperativeHandle` exposing `{ props, getInk, getTarget }`. Added `lastFocusableSelector` and `tabIndex` (default `0`) props. Both sentinel `onFocus` handlers now use `event.relatedTarget` to redirect outside entry (and cross-sentinel focus) to the configured first/last boundary selector, and internal exit to the opposite boundary selector. PrimeReact never reads `lastFocusableSelector` (reference defect not copied); Ultimate supports both selectors. `FocusTrapHandle` is exported from the package entry point.
- **Vue `packages/vue-core/src/focus-trap/focus-trap.ts` (rows 5, 6, 7 and 8).** `FocusTrapBindingValue` adds `tabIndex`, `onFocusIn` and `onFocusOut`. The sentinel spans now honor `binding.tabIndex ?? 0` and both `firstFocusableSelector` and `lastFocusableSelector`. The `MutationObserver` now walks from `mutation.nextSibling` when `!el.contains(document.activeElement)` to recover focus after the removed node instead of always jumping to the first focusable element. `focusin`/`focusout` listeners call `onFocusIn`/`onFocusOut`. The bound element exposes `el.$focustrap.autoFocus(options?)` even when mounted disabled; the API uses only the call's options, as in PrimeVue, and is removed on unmount.
- **Shared boundary decision.** `packages/uix-utils/src/dom/methods/getFocusTrapBoundary.ts` resolves sentinel direction for all three cores using the same outside-entry and internal-wrap rules described above. Framework-specific lifecycle, focusable selectors and focus calls remain in their respective cores.
- **Current-source classification after re-reading pinned sources (C/P/M/I/N).** The frozen report and historical totals are unchanged. Current rows 1–13 are: row 1 Tab/Shift+Tab wrap — Angular C, React C, Vue C; row 2 outside focus redirect — C/C/C; row 3 initial autofocus — N/C/C; row 4 disabled — C/C/C; row 5 child-list recovery — N/N/C; row 6 selectors and sentinel `tabIndex` — N/C/C; row 7 focus-in/out callbacks — N/N/C; row 8 imperative access — N/C/C; rows 9–13 (Aura stylesheet/tokens, `pt`, `ptOptions`, unstyled mode, per-instance `dt`) — N/N/N for all three frameworks. Totals: Angular 3 C / 10 N; React 6 C / 7 N; Vue 8 C / 5 N. All historical P/M rows in the ticket are now C or N according to applicability; no row is I.
- **Rulings recorded (2026-11-20).** Angular and Vue `pt`/`ptOptions` remain N + reference defect; `unstyled`/`dt` remain N in all three frameworks. Angular row 3 (`autoFocus`) remains N; Vue `autoFocus` defaults to `false` at runtime (PrimeVue's typed default `true` is a reference defect not copied). PrimeReact ships no `focustrap.d.ts` or catalog entry.
- **Evidence.** Unit tests pass in `packages/ng-core/src/focus-trap/focus-trap.spec.ts`, `packages/react-core/src/focus-trap/focus-trap.spec.tsx` and `packages/vue-core/src/focus-trap/focus-trap.spec.ts`. Real-browser tests cover Angular Tab/Shift+Tab wrapping and outside-entry redirection, the computed hidden style of Angular sentinels, and React outside-entry redirection; React and Vue Dialog e2e tests also exercise real Tab wrapping via sentinels.
- **Metadata.** Added the `FocusTrap` record in `packages/component-metadata/src/records/focus-trap.ts`, registered it in `src/index.ts` and `scripts/source-map.json`, generated `packages/{ng,react,vue}/src/focus-trap/focus-trap.api.mdx`, and updated counts in `test/package-exports.test.ts` and `test/generate-api-docs.test.ts` (269 → 272 API pages, 105 records). `@ultimate/component-metadata` `validate`, `drift:check` and `test` pass; the generated Skills and LLM-context files were refreshed by `@ultimate/ai`.
- **Provenance records.** `docs/architecture/provenance/{ng,react,vue}-core.json` descriptions were updated for the FocusTrap entries.
- **Visual baselines.** None were added because the sentinels use the shared hidden-accessible utility and remain visually hidden.

### L0b ImageCompare source disclosure

Ticket #258 (spec #167) updates Angular and Vue against PrimeNG 21.1.9 and PrimeVue 4.5.5; React has no ImageCompare oracle. The frozen report `docs/architecture/research/phase4/batch2/imagecompare.md` is unchanged. The current row-by-row record and verification are in `docs/architecture/research/phase4/batch2/imagecompare-ticket-258.md`; the pinned source comparisons and ADR-064 classifications are in `docs/architecture/research/phase4/batch2/imagecompare-ticket-258-source-classification.md`.

- Direction-aware clipping (Angular rows 3 and 4, Vue row 3): styled input resolves `imagecompare.scope.x` through `$dt`, so the variable follows the configured theme prefix, including a runtime change after input. The mounted component rewrites its last reveal value on `theme:change`, removes the obsolete variable and unsubscribes on teardown. The shared `:dir(rtl)` CSS responds to ancestor direction changes after mount. Angular preserves PrimeNG's directional inline clipping on input in unstyled mode; Vue follows PrimeVue's CSS-based reveal.
- Pass-through and attributes (Angular rows 8 and 9, Vue rows 7–9): Angular maps host/root/slider via `UBind`; Vue forwards root attributes via `ptmi` and maps slider via `ptm`. Both `ptOptions` rows remain P under ADR-080 until global `pt` exists. Inherited `unstyled` and `dt` are reclassified against ADR-085.
- Shared styles (ADR-082): `@ultimate/uix-styles/imagecompare` consolidates the existing G3-E E-1 rules derived from `@primeuix/styles` 2.0.3. The previously approved Angular-only E1-V2 C1 span-positioning adjustment remains in the Angular adapter; Vue uses the shared default. No Prime runtime dependency is added.
- Source provenance entries cover both components, style adapters, public barrels, shared CSS, and authored unit/browser tests. The ticket-specific inventory views describe current source; historical product-run claims retain their pinned revision.

### L0b Editor source disclosure

Ticket #255 (spec #167) adds `UEditor` for Angular, React and Vue on Tiptap 3 (MIT, optional lazy peers, ADR-055 as amended by ADR-110). The frozen report `docs/architecture/research/phase4/batch7/editor.md` is unchanged.

- Components: Ultimate-authored. Prime's Editor is Quill-based and its code is not ported.
- Copied upstream material: the Aura `editor` tokens (`@primeuix/themes` 2.0.3) and the toolbar/content token declarations in `@ultimate/uix-styles/editor` (`@primeuix/styles` 2.0.3). The ADR-064 classification is in `docs/architecture/research/phase4/batch7/editor-255-source-classification.md`.
- Manifests: `docs/architecture/provenance/{ng,react,vue,themes,uix-styles}.json`.
- Differences from the spec capability matrix: `pt.hooks` (row 13, React and Vue) is not built (ADR-080). `defaultValue` (React, Vue) and `editorStyle` (all three) are additions the matrix does not list. `editorLabel` (all three, default "Rich text editor") is also added: it names the editing surface, which axe reports as an unnamed `textbox` otherwise.
- Optional peers: each Tiptap `import()` carries its own `.catch()`, so an application without the packages still bundles (checked with esbuild on the built output).

### L0b review follow-ups

Review of the merged L0b tickets under spec #167. The frozen Phase 4 reports are unchanged.

- **Chart (#251).** Each `import("chart.js/auto")` carries its own `.catch()`, so an application without the optional peer still bundles.
- **Editor (#343).** Angular and React guard optional Tiptap type imports in their published declarations. All three framework toolbars disable controls when the corresponding Tiptap commands or required text style mark are unavailable, and while the editor is not loaded. A consumer-supplied `StarterKit` keeps the Editor link policy under its own link options. The changes are Ultimate-authored.
- **BlockUI (#248, Angular).** Destroying the component removes a mask moved into `target`; `#content` is matched only among direct content.
- **Card (#250, Angular).** The five templates are matched only among direct content.
- **AnimateOnScroll (#247, Angular and Vue).** The deferred observer bind is cancelled on destroy.
- **Fluid (#256).** Angular `UButton` detects a `Fluid` ancestor when `fluid` is unset; Vue `USplitButton` takes the fluid layout inside `Fluid`.
- **Divider (#254).** The structural CSS moved to `@ultimate/uix-styles/divider` (ADR-082). Row 14 (`ptOptions`) stays P (ADR-080).

#### Source comparison (ADR-064)

The PrimeVue 4.5.5 and PrimeReact 10.9.9 archives matched their SHA-256 values in `checksums.json`.

| Ultimate file                                              | Source class | Comparison                                                                                                                |
| ---------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `packages/vue/src/deferred-content/DeferredContent.vue`    | COPY         | Same template, `loaded` state and scroll-listener methods as `packages/primevue/src/deferredcontent/DeferredContent.vue`. |
| `packages/react/src/deferred-content/deferred-content.tsx` | REFERENCE    | Same load rule as `components/lib/deferredcontent/DeferredContent.js`, written again as a typed `forwardRef`.             |
| `packages/react/src/deferred-content/index.ts`             | authored     | The pinned directory has no index module.                                                                                 |
| `packages/vue/src/deferred-content/BaseDeferredContent.ts` | authored     | `packages/primevue/src/deferredcontent/` holds no base module; searched that directory and its `style/` folder.           |
| `packages/uix-styles/src/divider/index.ts`                 | COPY         | `@primeuix/styles` 2.0.3 divider rules with adapted selectors.                                                            |

### Stepper (#271)

Ticket #271 (spec #167) implements the previously partial or missing Stepper behaviors across Angular, React, and Vue. The historical Phase 4 report `docs/architecture/research/phase4/batch7/stepper.md` remains unchanged. Current-source classifications and evidence below are recorded separately.

- **Shared structure and styles (ADR-082).** `@ultimate/uix-styles/stepper` now owns the common structure, disabled-step rules, Aura-backed tokens, and vertical panel layout. The vertical `u-collapsible` motion is implemented per framework (`createMotion` in Angular and React, `createMotionTransitionHooks` in Vue). All three framework style modules consume it. React adds only its `headerPosition` rules locally.
- **Aura token resolution (row 15).** `dt('disabled.opacity')` in `packages/uix-styles/src/stepper/index.ts` resolves to `disabledOpacity: "0.6"` in `packages/themes/src/presets/aura/base.ts` (`--u-disabled-opacity`), alongside the `stepper` preset tokens in `packages/themes/src/presets/aura/stepper.ts`.
- **Current-source reclassification.**
  - **Angular:** rows 7 (step and panel `#content` contexts exposing the step state, activation callbacks, and the header/panel IDs needed to preserve tab associations in a replacement header), 8 (header tab IDs, `aria-controls`, panel `aria-labelledby`), 10 (vertical panel enter/collapse motion), 15 (Aura-backed `stepper` token key), and 16 (`pt`) → **C**. Row 17 (`ptOptions`) → **P** under ADR-080. Rows 18 (`unstyled`) and 19 (per-instance `dt`) → **C**.
  - **React:** rows 5 (vertical header/content layout), 8 (linked tab and tabpanel semantics), 10 (vertical `u-collapsible` motion), 11 (custom header template with documented tab attributes), 14 (top/right/bottom/left position layout), 15 (shared Aura-backed CSS), and 16 (`pt`, including `stepperpanel.root` and `content` on horizontal and vertical tabpanels, with `content` applied once per panel) → **C**. Row 17 (`ptOptions`) → **P** under ADR-080; row 18 (`unstyled`) → **C**. The React panels expose previous/next callbacks so consumers can gate progression in their content render function.
  - **Vue:** rows 8 (linked tab and tabpanel semantics), 10 (vertical enter/collapse motion), 15 (shared Aura-backed CSS), and 16 (`pt`) → **C**. Row 17 (`ptOptions`) → **P** under ADR-080. Rows 18 (`unstyled`) and 19 (per-instance `dt`) → **C**.
- **Browser evidence.** Playwright checks each framework's header focus and Enter/Space activation, vertical animation start, and associated panel visibility. React additionally checks all four header positions. Angular and Vue expose no roving-tabindex or arrow-key navigation contract; the checks cover native button Tab/Enter/Space behavior without claiming one.
- **Metadata and snapshots.** `packages/component-metadata/src/records/stepper.ts` and the generated Angular and React API pages describe the added properties. The Stepper tests verify the ARIA relationships. The AI context reflects the updated record. Inventory and provenance manifests are updated alongside the source changes.
- **Pinned reference sources (ADR-064).** `packages/uix-styles/src/stepper/index.ts` is adapted from `@primeuix/styles` 2.0.3 `dist/stepper/index.mjs`; the Angular and Vue stepper families were compared against PrimeNG 21.1.9 and PrimeVue 4.5.5, and React's `stepper.tsx` against PrimeReact 10.9.9. New entries that retain upstream expression are classified COPY; reimplemented files, barrels, and test suites compared against upstream without retained expression are REFERENCE; authored files without an upstream counterpart are ORIGINAL. The three pre-existing manifest entries (`packages/ng/src/stepper/stepper-style.ts`, `packages/vue/src/stepper/stepper-style.ts`, and `packages/vue/src/stepper/StepperSeparator.vue`) are left unchanged without retroactive classification per ADR-064 §4 and §6. Source archive digests match `docs/architecture/checksums.json`. Per-file comparisons are in the ADR-064 source-comparison table below.

#### Source comparison (ADR-064)

The PrimeNG 21.1.9, PrimeReact 10.9.9, PrimeVue 4.5.5 and `@primeuix/styles` 2.0.3 archives matched their SHA-256 values in `docs/architecture/checksums.json`.

Search scope for the barrels, tests and stories below included `**/stepper/index.*`, `**/stepper/public_api.*`, `**/stepper.spec.*` and `**/stepper.stories.*` across all eight archives in `checksums.json`. The framework source directories were `packages/primeng/src/stepper/`, `components/lib/stepper/`, `components/lib/stepperpanel/` and `packages/primevue/src/stepper/`. No matching Storybook stories, React or Vue component barrels, or Vue Stepper spec were found. Showcase pages and theme indexes are separate from component exports.

| Ultimate file                                    | Source class              | Comparison                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------ | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/uix-styles/src/stepper/index.ts`       | COPY                      | Adapted from the pinned `@primeuix/styles` stepper rules (`dist/stepper/index.mjs`): `u-` selectors, `dt()` tokens and vertical layout rules. The framework components apply `u-collapsible` motion.                                                                                                                                                                                                                   |
| `packages/ng/src/stepper/stepper-style.ts`       | pre-existing (ADR-064 §6) | Imports `@ultimate/uix-styles/stepper` and maps class slots to framework `cx` keys. Pre-existing manifest entry (legacy `reference-derived`) left unchanged without retroactive classification.                                                                                                                                                                                                                        |
| `packages/ng/src/stepper/stepper.ts`             | COPY                      | Retains PrimeNG 21.1.9 stepper.ts Stepper statements (value model, linear and motionOptions inputs, stepItems content query, updateValue, isStepActive), adapted to UBaseComponent and UBind, with a computed last step item for the vertical separators.                                                                                                                                                              |
| `packages/ng/src/stepper/step.ts`                | COPY                      | Retains PrimeNG 21.1.9 stepper.ts statements for step activity and disabled logic (a step is disabled when it is not active and either `linear` or its own `disabled` is set), adapted to UBaseComponent, UBind pt sections, #content context, tab IDs and automatic horizontal separators. The optional Angular input reads the enclosing item value in vertical mode. PrimeNG uses an optional model.                |
| `packages/ng/src/stepper/step-item.ts`           | COPY                      | Retains the PrimeNG 21.1.9 stepper.ts StepItem template and active statement (pcStepper.value() === value()), adapted to UBaseComponent and UBind.                                                                                                                                                                                                                                                                     |
| `packages/ng/src/stepper/step-list.ts`           | COPY                      | Retains the PrimeNG 21.1.9 StepList child query and pass-through host, adapted to UBaseComponent.                                                                                                                                                                                                                                                                                                                      |
| `packages/ng/src/stepper/step-panel.ts`          | COPY                      | Retains the PrimeNG 21.1.9 stepper.ts StepPanel active statement, #content context shape and contentWrapper > separator + content structure, adapted to UBaseComponent and UBind, reciprocal tab/panel IDs, a separator rule based on the last step item, and u-collapsible motion through createMotion.                                                                                                               |
| `packages/ng/src/stepper/step-panels.ts`         | COPY                      | Retains the PrimeNG 21.1.9 StepPanels container template and pass-through host, adapted to UBaseComponent.                                                                                                                                                                                                                                                                                                             |
| `packages/ng/src/stepper/stepper-separator.ts`   | COPY                      | Adapts the PrimeNG 21.1.9 StepperSeparator host and pt section to UBaseComponent. Ultimate adds `aria-hidden="true"`.                                                                                                                                                                                                                                                                                                  |
| `packages/ng/src/stepper/index.ts`               | REFERENCE                 | `packages/primeng/src/stepper/public_api.ts`. PrimeNG exports the component and style modules with wildcards. Ultimate names seven components and two template context types from separate files.                                                                                                                                                                                                                      |
| `packages/ng/src/stepper/stepper.spec.ts`        | REFERENCE                 | `packages/primeng/src/stepper/stepper.spec.ts`. PrimeNG tests component inputs, IDs and navigation. Ultimate uses its own TestBed hosts and assertions for nested steppers, motion, pass-through and ARIA relationships. Shared Angular testing calls are framework APIs.                                                                                                                                              |
| `packages/ng/src/stepper/stepper.stories.ts`     | ORIGINAL                  | Authored Angular usage stories.                                                                                                                                                                                                                                                                                                                                                                                        |
| `packages/react/src/stepper/stepper.tsx`         | COPY                      | Retains PrimeReact 10.9.9 Stepper.js statements for previous/next callback bounds and linear header gating, adapted to typed props, useId ids, pt sections and the vertical motion. The same file also retains StepperContent.js (tabpanel), StepperHeader.js (header button) and StepperSeparator.js (aria-hidden separator), so it is COPY against all four upstream files.                                          |
| `packages/react/src/stepper/stepper-panel.tsx`   | REFERENCE                 | Reimplements PrimeReact `StepperPanel.js` marker component with typed props, header template and panel pt.                                                                                                                                                                                                                                                                                                             |
| `packages/react/src/stepper/stepper-style.ts`    | COPY                      | Imports shared stepper CSS and maps PrimeReact `StepperBase.js` class slots plus local `headerPosition` rules.                                                                                                                                                                                                                                                                                                         |
| `packages/react/src/stepper/index.ts`            | REFERENCE                 | `components/lib/stepper/package.json`. PrimeReact publishes Stepper and StepperPanel as separate package entries. Ultimate exports both components and their TypeScript types from one module.                                                                                                                                                                                                                         |
| `packages/react/src/stepper/stepper.spec.tsx`    | REFERENCE                 | `components/lib/stepper/Stepper.spec.js`. PrimeReact tests selection, external control, change events and navigation buttons. Ultimate uses separate Vitest fixtures and assertions for header callbacks, pass-through, layout and motion.                                                                                                                                                                             |
| `packages/react/src/stepper/stepper.stories.tsx` | ORIGINAL                  | Authored React usage stories.                                                                                                                                                                                                                                                                                                                                                                                          |
| `packages/vue/src/stepper/stepper-style.ts`      | pre-existing (ADR-064 §6) | Imports `@ultimate/uix-styles/stepper` and maps class slots to framework `cx` keys. Pre-existing manifest entry (legacy `reference-derived`) left unchanged without retroactive classification.                                                                                                                                                                                                                        |
| `packages/vue/src/stepper/BaseStepper.ts`        | COPY                      | Retains the PrimeVue 4.5.5 stepper/BaseStepper.vue prop declarations (value, linear), adapted to createBaseComponent and the Ultimate style module.                                                                                                                                                                                                                                                                    |
| `packages/vue/src/stepper/Stepper.vue`           | COPY                      | Retains PrimeVue 4.5.5 Stepper.vue state statements (d_value, value watcher, updateValue, isStepActive, isStepDisabled), adapted to a per-instance useId stepperId and root pt forwarding.                                                                                                                                                                                                                             |
| `packages/vue/src/stepper/Step.vue`              | COPY                      | Retains PrimeVue 4.5.5 step/Step.vue's template structure, ARIA attributes and isStepDisabled logic; the script is rewritten (no BaseStep, asChild, isCompleted, dataP or getPTOptions), with `activeValue` retained to forward from `$pcStepItem` when inside a `UStepItem` (so `[value]` is needed only on the item), reciprocal per-instance IDs, u- class slots and pt sections added. Ambiguity resolves to COPY. |
| `packages/vue/src/stepper/StepItem.vue`          | COPY                      | Retains PrimeVue 4.5.5 stepitem/StepItem.vue template and isActive statement, with root pt forwarding.                                                                                                                                                                                                                                                                                                                 |
| `packages/vue/src/stepper/StepList.vue`          | COPY                      | Retains PrimeVue 4.5.5 steplist/StepList.vue registration structure, with root pt forwarding.                                                                                                                                                                                                                                                                                                                          |
| `packages/vue/src/stepper/StepPanel.vue`         | COPY                      | Retains PrimeVue 4.5.5 steppanel/StepPanel.vue visibility and transition > contentWrapper > separator + content structure, with tabpanel labelling and pt sections.                                                                                                                                                                                                                                                    |
| `packages/vue/src/stepper/StepPanels.vue`        | COPY                      | Retains PrimeVue 4.5.5 steppanels/StepPanels.vue container template, with root pt forwarding.                                                                                                                                                                                                                                                                                                                          |
| `packages/vue/src/stepper/StepperSeparator.vue`  | pre-existing (ADR-064 §6) | Pre-existing GAP-063 manifest entry left unchanged without retroactive classification. The current implementation binds the parent `pt.separator` on both axes as in PrimeVue `stepper/StepperSeparator.vue` and adds `aria-hidden="true"`.                                                                                                                                                                            |
| `packages/vue/src/stepper/index.ts`              | REFERENCE                 | `packages/primevue/src/stepper/package.json`. PrimeVue points its package entry at Stepper.vue. Ultimate exports the component family and createBaseStepper from one TypeScript module.                                                                                                                                                                                                                                |
| `packages/vue/src/stepper/stepper.spec.ts`       | ORIGINAL                  | Authored tests for ARIA, motion, pt, ptOptions, unstyled and per-instance dt.                                                                                                                                                                                                                                                                                                                                          |
| `packages/vue/src/stepper/stepper.stories.ts`    | ORIGINAL                  | Authored Vue usage stories.                                                                                                                                                                                                                                                                                                                                                                                            |

#### Framework-specific source notes

- Angular step template contexts were missing from the frozen report's examined source. Vue's unstyled class suppression is per core-component instance. React panels remain mounted and hidden when inactive (existing behavior).
- Angular row 10 follows PrimeNG 21.1.9 `stepper.ts:388–392,511–517`. On each vertical transition `UStepPanel` merges panel `pt.motion`, stepper `pt.motion`, then stepper `motionOptions`. Later settings override earlier ones. The motion name defaults to `u-collapsible`.
- Row 17 remains **P** under ADR-080 in all three frameworks. The Stepper tests exercise custom instance `ptOptions.mergeProps` functions, including panel overrides in React. Merging global defaults with instance `pt` still requires a global source.
- Angular and Vue steps and panels inherit the enclosing item value. PrimeNG `stepper.ts:259,368` uses optional models. PrimeVue `step/BaseStep.vue` and `steppanel/BaseStepPanel.vue` default to `undefined`. Without an effective value, Ultimate disables the header, hides the panel and omits IDs and ARIA links. Vue distinguishes string and numeric values and encodes whitespace in string IDs.
- Angular inserts a separator after each horizontal header except the last, including custom headers (PrimeNG `stepper.ts:218–225,278–287`). Vertical panels draw their own separators. A consumer who also projects `<u-stepper-separator>` gets two separators; do not add one manually.
- Angular `#content` `activateCallback` does not check `disabled`, as PrimeNG does. React's header `clickCallback` does check it, so the frameworks differ on this guard.
- React row 13 (`start` and `end` slots) → **M**. PrimeReact 10.9.9 renders both slots (`Stepper.js:17–18,345–348`). `packages/react/src/stepper/stepper.tsx` exposes neither at `91a8472`, at `8ba2d301`, or in this change. The frozen report lists this row as complete, so it falls outside #271's historical partial and missing rows.
- React applies `root` to both the vertical wrapper and the tabpanel, matching PrimeReact `Stepper.js:254` and `StepperContent.js:15`. Use `panel` for the wrapper alone or `content` for the tabpanel alone to avoid duplicate `id` attributes and repeated bubbling handlers. Vue panel `pt` functions receive `context.active`.

### Message (#261)

Ticket #261 (spec #167) implements the historical Phase 4 gap rows (with row 7 remaining partial under ADR-080) for `UMessage` across Angular, React and Vue. The frozen report `docs/architecture/research/phase4/batch7/message.md` is unchanged.

- **Shared stylesheet (ADR-082).** Structural CSS moved to `@ultimate/uix-styles/message` (`packages/uix-styles/src/message/index.ts`), derived from `@primeuix/styles` 2.0.3 with `u-` selectors and keyframes (`u-message-content-wrapper`, `u-message-close-icon`, `u-message-enter-active`, `u-message-leave-active`, `u-animate-message-enter`, `u-animate-message-leave`). All three framework `message-style.ts` files import it. Upstream `outlined`, `simple`, `sm` and `lg` rules are omitted because current `UMessage` APIs do not expose `size` or `variant`.
- **Aura token note correction.** The frozen report listed `message.text.font.weight` as unresolved; current source confirms `text.fontWeight: "500"` is defined in `packages/themes/src/presets/aura/message.ts`.
- **Current-source reclassification:**
  - Angular: rows 1 (`text`/`escape` + projection), 3 (`#container`/`#icon`/`#closeicon` direct-child templates with icon and close button outside `#container`, plus `closeIcon`), 5 (enter/leave animation classes `.u-message-enter-active` / `.u-message-leave-active` with `animationend` listener and fallback), 6 (`pt` via `UBind`; `ptm('root')` targets the inner `[role="alert"]` element rather than `<u-message>` host), 8 (`unstyled`), 9 (per-instance `dt`), 10 (shared Aura-backed CSS) → **C**; row 7 (`ptOptions`) → **P** (ADR-080: accepted and typed, unobservable until global `pt` source lands).
  - React: rows 1 (truthy `content` prop/render-fn replacing icon/text, `text`, `children`, `aria-atomic="true"`), 6 (`pt` with defaulted `severity`), 8 (`unstyled`), 10 (Aura-backed shared CSS, ADR-067/ADR-082) → **C**; row 7 (`ptOptions`) → **P** (ADR-080).
  - Vue: rows 3 (`#container`/`#icon`/`#closeicon` slots + `closeIcon`), 4 (`role="alert"`, `aria-live="assertive"`, `aria-atomic="true"`), 5 (`<transition name="u-message" appear>`), 6 (`pt` and `ptmi('root')` attribute forwarding), 8 (`unstyled`), 9 (per-instance `dt`), 10 (shared Aura-backed CSS) → **C**; row 7 (`ptOptions`) → **P** (ADR-080).
- **Metadata.** `packages/component-metadata/src/records/message.ts` and the generated `message.api.mdx` pages updated; `validate`, `drift:check` and `test` pass.
- **Manifests.** `docs/architecture/provenance/{ng,react,vue,uix-styles}.json`.

#### Source comparison (ADR-064)

| Ultimate file                                 | Source class | Comparison                                                                                                                                                                                                                                                                                  |
| --------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/uix-styles/src/message/index.ts`    | COPY         | `@primeuix/styles` 2.0.3 message rules with `u-` selectors and keyframes; omits `outlined`, `simple`, `sm`, `lg` rules.                                                                                                                                                                     |
| `packages/ng/src/message/message.ts`          | REFERENCE    | Reimplemented on `UBaseComponent` vs `packages/primeng/src/message/message.ts` (`text`/`escape`, direct-child `#container`/`#icon`/`#closeicon`, `pt`, `unstyled`, `dt`, motion).                                                                                                           |
| `packages/ng/src/message/message-style.ts`    | REFERENCE    | Imports `@ultimate/uix-styles/message` and maps Ultimate DOM class slots vs `packages/primeng/src/message/style/messagestyle.ts`.                                                                                                                                                           |
| `packages/ng/src/message/index.ts`            | ORIGINAL     | Barrel exporting `UMessage` and `UMessageContainerTemplateContext`; searched `packages/primeng/src/message/` (no matching barrel).                                                                                                                                                          |
| `packages/react/src/message/message.tsx`      | REFERENCE    | Typed `forwardRef` vs `components/lib/message/Message.js` (truthy `content`/`text`, `aria-atomic="true"`, `pt`, `unstyled`; retains Ultimate `closable`/`life`/`closeIcon`).                                                                                                                |
| `packages/react/src/message/message-style.ts` | REFERENCE    | Imports `@ultimate/uix-styles/message` (ADR-067/ADR-082) and maps Ultimate DOM class slots vs `components/lib/message/MessageBase.js`.                                                                                                                                                      |
| `packages/react/src/message/index.ts`         | ORIGINAL     | Barrel exporting `UMessage` and `UMessageProps`; searched `components/lib/message/` (no matching barrel).                                                                                                                                                                                   |
| `packages/vue/src/message/BaseMessage.ts`     | REFERENCE    | Extends `createBaseComponent` vs `packages/primevue/src/message/BaseMessage.vue` (inherits `pt`, `ptOptions`, `unstyled`, `dt`).                                                                                                                                                            |
| `packages/vue/src/message/Message.vue`        | REFERENCE    | Matches `packages/primevue/src/message/Message.vue` (assertive/atomic alert, `<transition name="u-message" appear>`, `#container`/`#icon`/`#closeicon` slots); adapts the pin’s `ptmi('transition')` / `ptm('root')` to `ptm('transition')` / `ptmi('root')` for root attribute forwarding. |
| `packages/vue/src/message/message-style.ts`   | REFERENCE    | Imports `@ultimate/uix-styles/message` and maps Ultimate DOM class slots vs `packages/primevue/src/message/style/MessageStyle.js`.                                                                                                                                                          |
| `packages/vue/src/message/index.ts`           | ORIGINAL     | Barrel exporting `UMessage` and `createBaseMessage`; searched `packages/primevue/src/message/` (no matching barrel).                                                                                                                                                                        |

### Ripple (#267)

- **Shared tokens and structural CSS (ADR-074, ADR-082).** Added Aura `ripple` tokens (`packages/themes/src/presets/aura/ripple.ts`, `light: rgba(0,0,0,0.1)` / `dark: rgba(255,255,255,0.3)`) and `@ultimate/uix-styles/ripple` (`packages/uix-styles/src/ripple/index.ts`) with `.u-ripple`, `.u-ink`, `.u-ink-active`, `.u-ripple-disabled .u-ink`, and `@keyframes u-ripple`.
- **Global config.** Angular, React and Vue expose minimal `ripple` configuration, now defaulting to `false` in all three frameworks per the approved follow-up, matching their pinned Prime defaults.
- **Angular (`packages/ng/src/ripple/ripple.ts`).** Registers Aura `ripple` variables and `@ultimate/uix-styles/ripple` structural CSS on `ngCoreStyleSheetFor(this.document)`; clears pending timeout on `remove()`/`ngOnDestroy()` and avoids duplicate ink/listener creation on effect re-runs. Always registers hidden-accessible CSS when the effect is enabled; skips styled registrations in global unstyled mode.
- **React (`packages/react/src/ripple/`).** New standalone `URipple` primitive (`React.memo(React.forwardRef)`) gated by `UltimateConfigProvider`, using `pointerdown` host sizing/positioning, `animationend` + 401ms timeout cleanup, imperative ref handle (`props`, `getInk`, `getTarget`), root ink `pt`/`ptOptions`, host class restoration, and shared structural CSS.
- **Vue (`packages/vue/src/ripple/`).** Keeps custom directive form `v-ripple` (ADR-034); adds reactive `ultimateConfig.ripple` gating, host/ink markers (`.u-ripple`, `data-u-ripple="true"`, `data-u-ink="true"`, `data-u-ink-active`, `data-uc-name="ripple"`), `registerComponentStyle("ripple", rippleStyleModule)`, root ink `pt`/`ptOptions` resolved at creation, and class restoration on directive updates.
- **Source reclassification:** `docs/architecture/research/phase4/batch7/ripple-267-source-classification.md` (frozen `ripple.md` untouched).

### L0b OrganizationChart source disclosure

Ticket #264 (spec #167) closes the React and Vue Phase 4 gap rows for `UOrganizationChart`. Angular's 24 rows remain held under ADR-054 (own Spec/Plan after Tree/TreeSelect/TreeTable), so #264 stays open to track them. The frozen report `docs/architecture/research/phase4/batch4/organizationchart.md` is unchanged.

- **React (`packages/react/src/organization-chart/`):**
  - Row 3 (layout/connectors): keeps semantic `tree`/`treeitem`/`group` flex markup, chunks children in rows of 10 (`MAX_CHILDREN_PER_ROW = 10`, matching PrimeReact), and replaces hard-coded connectors with `dt('organizationchart.connector.*')` and `dt('organizationchart.gutter')` pseudo-element connectors supporting LTR and RTL.
  - Row 8 (`onNodeSelect`/`onNodeUnselect`): emits `{ originalEvent, node }` while keeping `onSelectionChange`.
  - Row 10 (expand/collapse): **stays partial + PrimeReact reference defect**, as ruled in the report. Ultimate toggles child visibility; PrimeReact never renders children when `node.expanded === false`. The defect is not copied.
  - Row 13 (explicit `leaf: false`): renders toggle button and `aria-expanded` when `node.leaf === false` even without `children`.
  - Row 15 (collapsed descendants): keeps descendants mounted and hides them with `visibility: hidden` so layout space is retained.
  - Row 16 (`nodeTemplate`): renders custom node content when provided, falling back to `node.label`.
  - Row 17 (`togglerIcon` & state-reflecting icons): defaults to chevron-down/chevron-up SVGs (ADR-056 need-driven) and supports `togglerIcon` node or render function. The prior `expectTypeOf` exclusion test was removed to match ticket #264.
  - Row 18 (`node.className`/`node.style`): applied to the node content element.
  - Row 20 (root attrs & ref): `forwardRef` handle exposing `{ props, getElement }` and forwarding `id`, `style`, and rest attributes to root.
  - Rows 21–23 (`pt`, `ptOptions`, `unstyled`): wired through `useComponentBase`, `createPassThrough`, and `useMergeProps`. Row 22 (`ptOptions`) **stays P** until a global `pt` source exists (ADR-080).
  - Row 25 (Aura tokens): consumes Aura `organizationchart` tokens via `dt()` (resolved through ADR-078 hyphen-stripping lookup).
- **Vue (`packages/vue/src/organization-chart/`):**
  - Row 3 (layout/connectors, GAP-127): replaces hard-coded connectors with `dt('organizationchart.connector.*')` and `dt('organizationchart.gutter')` pseudo-element connectors. `packages/themes/test/utils/g3e-port.mjs` updated accordingly (including `> span, > svg` for the toggle icon selector).
  - Row 8 (`node-select`/`node-unselect`): emits the node alongside `update:selectionKeys`.
  - Row 9 (initial expansion): a node is expanded when `collapsedKeys[key] === undefined`, as in PrimeVue 4.5.5. Toggling uses the same test (PrimeVue's toggle handler tests truthiness, which is not copied).
  - Rows 11–12 (`collapsible` / `node.collapsible: false`): global `collapsible` controls toggle visibility and clickability only; `collapsedKeys` still governs expansion. Per-node `collapsible: false` hides the toggle and ignores toggling.
  - Row 13 (explicit `leaf: false`): renders toggle button and `aria-expanded` when `node.leaf === false` even without `children`.
  - Row 14 (`node-expand`/`node-collapse`): emits the toggled node alongside `update:collapsedKeys`.
  - Row 15 (collapsed descendants): keeps descendants mounted and hides them with `visibility: hidden`.
  - Row 16 (slots): supports typed slot (`$slots[node.type]`) and `default` slot receiving `{ node }`.
  - Row 17 (toggle icon slots & glyph, GAP-128): defaults to chevron-down/chevron-up SVGs inside `<button type="button">` and supports `toggleicon` and `togglericon` slots receiving `{ expanded, node }`.
  - Row 18 (`node.styleClass`/`node.style`): applied to node content (retaining `node.className` as extra).
  - Rows 21–25 (`pt`, `ptOptions`, `unstyled`, `dt`, Aura tokens): `inheritAttrs: false`, `ptmi('root')`, `ptm` on `node`, `nodeContent`, `nodeToggleButton`, `nodeToggleButtonIcon`, and `nodeChildren`, plus token-driven connector CSS. Row 22 (`ptOptions`) **stays P** (ADR-080).
- **Chevron SVG geometry:** the inline 14×14 chevron-up/chevron-down path data is copied from PrimeVue 4.5.5 `packages/icons`, keeping the change local to OrganizationChart without expanding `@ultimate/*-core` icon exports.
- **Shared styles (ADR-082):** the structural CSS is in `@ultimate/uix-styles/organizationchart`. The React `.u-organization-chart-children-rows` rule stays local because only React chunks children into rows.

#### Source comparison (ADR-064)

The PrimeVue 4.5.5 and PrimeReact 10.9.9 archives are the pinned extracts under `.vendor-cache`.

| Ultimate file                                                       | Source class | Comparison                                                                                             |
| ------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------ |
| `packages/uix-styles/src/organizationchart/index.ts`                | COPY         | `@primeuix/styles` 2.0.3 node and toggle rules with adapted selectors; Ultimate layout and connectors. |
| `packages/react/src/organization-chart/organization-chart-style.ts` | COPY         | Composes the shared CSS.                                                                               |
| `packages/react/src/organization-chart/organization-chart.tsx`      | COPY         | Behaviour follows PrimeReact 10.9.9; chevron paths copied from PrimeVue icons.                         |
| `packages/vue/src/organization-chart/OrganizationChart.vue`         | COPY         | Behaviour follows PrimeVue 4.5.5; chevron paths copied from PrimeVue icons.                            |

### L0b ProgressSpinner source disclosure

Ticket #266 (spec #167) updates Angular, React, and Vue `UProgressSpinner` against PrimeNG 21.1.9, PrimeReact 10.9.9, and PrimeVue 4.5.5. The frozen report `docs/architecture/research/phase4/batch5/progressspinner.md` is unchanged. The current row-by-row reclassification and Chromium verification notes are in `docs/architecture/research/phase4/batch5/progressspinner-ticket-266.md`.

- Pass-through and attributes: Angular wires `UBind` for `host`/`root`/`spin`/`circle`; Vue wires `ptmi('root')`, `ptm('spin')`, and `ptm('circle')`; React wires `createPassThrough("progress-spinner", ...)` and `useMergeProps()` across `root`, `spin`, and `circle`, forwards native root attributes with `ariaLabel` precedence, and exposes `UProgressSpinnerRef` (`{ props, getElement }`). All three `ptOptions` rows remain P under ADR-080 until a global `pt` source exists. Inherited `unstyled` and `dt` (Angular, Vue) are reclassified against ADR-085.
- React styling (rows 8–10): `packages/react/src/progress-spinner/progress-spinner-style.ts` replaces its local `2rem` / hardcoded-hex CSS with the `@primeuix/styles` 2.0.3 structural rules (`100px` geometry) and `dt('progressspinner.colorOne')`–`dt('progressspinner.colorFour')` (ADR-067, ADR-078), matching Angular and Vue. Rendered CSS is byte-identical across all three frameworks.
- Provenance manifests: entries added in `docs/architecture/provenance/{ng,react,vue}.json` and removed from `docs/architecture/provenance/known-missing.json`. `packages/ng/src/progress-spinner/progress-spinner-style.ts` and `packages/vue/src/progress-spinner/progress-spinner-style.ts` were already recorded. No Prime runtime dependency is added.
- Shared styles (ADR-082): `@ultimate/uix-styles/progressspinner` consolidates the `@primeuix/styles@2.0.3` progressspinner rules with `u-` selectors and camelCase Aura `dt()` keys. Angular, React, and Vue all import `{ style as css }` from `@ultimate/uix-styles/progressspinner`.

#### Source comparison (ADR-064)

| Ultimate file                                                            | Source class | Status                         | Comparison                                                                                                                                                |
| ------------------------------------------------------------------------ | ------------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/uix-styles/src/progressspinner/index.ts`                       | COPY         | `adapted`                      | `@primeuix/styles@2.0.3` `src/progressspinner/index.ts` structural CSS with `u-` selectors and camelCase Aura `dt()` token wiring (ADR-082).              |
| `packages/ng/src/progress-spinner/progress-spinner.ts`                   | COPY         | `adapted`                      | PrimeNG 21.1.9 `src/progressspinner/progressspinner.ts`: doc comments, template and pass-through statements retained; `UBaseComponent`/`UBind` wiring.    |
| `packages/react/src/progress-spinner/progress-spinner.tsx`               | COPY         | `adapted`                      | PrimeReact 10.9.9 `components/lib/progressspinner/ProgressSpinner.js`: imperative handle and circle prop structure retained; typed `forwardRef`.          |
| `packages/vue/src/progress-spinner/ProgressSpinner.vue`                  | COPY         | `adapted`                      | PrimeVue 4.5.5 `src/progressspinner/ProgressSpinner.vue`: template structure retained.                                                                    |
| `packages/vue/src/progress-spinner/BaseProgressSpinner.ts`               | COPY         | `adapted`                      | PrimeVue 4.5.5 `src/progressspinner/BaseProgressSpinner.vue`: prop declarations retained.                                                                 |
| `packages/{ng,react,vue}/src/progress-spinner/progress-spinner-style.ts` | COPY         | `adapted`                      | Thin adapters importing `@ultimate/uix-styles/progressspinner` (ADR-082) alongside each `classes` map.                                                    |
| `packages/{ng,react,vue}/src/progress-spinner/*.spec.*`                  | REFERENCE    | `reimplemented-with-reference` | Compared with `progressspinner.spec.ts` (PrimeNG) and `ProgressSpinner.spec.js` (PrimeReact, PrimeVue); only test-harness boilerplate in common.          |
| `packages/ng/src/progress-spinner/index.ts`                              | REFERENCE    | `reimplemented-with-reference` | Compared with PrimeNG `src/progressspinner/public_api.ts`; only the barrel form in common.                                                                |
| `packages/{react,vue}/src/progress-spinner/index.ts`                     | ORIGINAL     | `authored`                     | No index module in PrimeReact `components/lib/progressspinner/` or PrimeVue `packages/primevue/src/progressspinner/` (searched both, including `style/`). |
| `packages/react/src/progress-spinner/progress-spinner.stories.tsx`       | ORIGINAL     | `authored`                     | No story file in PrimeReact `components/lib/progressspinner/`, `components/doc/progressspinner/` or `pages/progressspinner/`.                             |

### Inplace (#259)

Ticket #259 (spec #167) closes the Inplace gap rows (ADR-112). The frozen report `docs/architecture/research/phase4/batch2/inplace.md` is unchanged.

- The structural CSS moved from the Angular and Vue style modules to `@ultimate/uix-styles/inplace` (ADR-082), and React now uses it too. ADR-064 class: COPY of the `@primeuix/styles` 2.0.3 inplace rules with selectors adapted to Ultimate's DOM.
- The React close-button rules appended in `packages/react/src/inplace/inplace-style.ts` and the added component behavior are Ultimate-authored, with PrimeReact 10.9.9 and PrimeVue 4.5.5 as behavior references.

### L0b KeyFilter source disclosure

Ticket #260 (spec #167) closes the KeyFilter Phase 4 gap rows against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004); the sources were read from the checksum-verified archives in `.vendor-cache`. Divergences are recorded in ADR-113. The frozen Phase 4 report is unchanged.

- **Angular.** `validateOnly` now produces a `validatePattern` validation error, Android filters on `input`, control and legacy Safari key codes are let through, and pasted text is tested whole when the pattern has a `{n}` quantifier. A runtime change of `validateOnly` or the pattern re-runs form validation through `registerOnValidatorChange` (#346).
- **React.** Presets use PrimeReact's single-character masks, only the typed key is tested, `validateOnly` leaves keys and paste alone and reports validity through `onValidate`, Android filters on `beforeinput`, and a textarea host is typed.
- **Vue.** Presets use PrimeVue's single-character masks and can be chosen by modifier (`v-key-filter.int`), only the typed key is tested, `validateOnly` tests the would-be value, IME composition is handled, and a textarea host is supported.
- **Row-by-row reclassification (ticket rows only).** C = matches the pinned oracle or a recorded divergence, I = intentionally different (ADR), N = not applicable or a reference defect, `—` = the row was not a Phase 4 P/M row.

  | Row | Capability                       | Angular     | React                         | Vue         |
  | --- | -------------------------------- | ----------- | ----------------------------- | ----------- |
  | 3   | Preset semantics                 | —           | C                             | C (ADR-113) |
  | 5   | Keypress blocking, custom RegExp | —           | C                             | C           |
  | 7   | Paste filtering                  | C           | —                             | —           |
  | 8   | `validateOnly` mode              | —           | C                             | C (ADR-113) |
  | 9   | `validateOnly` validation result | C           | C (ADR-113)                   | —           |
  | 10  | Android/IME handling             | C           | C                             | C (ADR-113) |
  | 11  | Legacy/Safari key codes          | C (ADR-113) | —                             | —           |
  | 12  | Host integration                 | —           | I (ADR-086, ADR-097, ADR-113) | C           |
  | 13  | `ngModelChange` output           | C (ADR-113) | —                             | —           |
  | 16  | `pt`                             | —           | —                             | N (ADR-113) |
  | 17  | `ptOptions`                      | —           | —                             | N (ADR-113) |

#### KeyFilter source comparison (ADR-064)

| Ultimate file                                 | Source class | Comparison                                                                                                                                                           |
| --------------------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ng/src/key-filter/key-filter.ts`    | COPY         | Retains the preset masks, `findDelta`, the Android `input` revert flow and the `keypress` and `paste` control flow of `packages/primeng/src/keyfilter/keyfilter.ts`. |
| `packages/react/src/key-filter/key-filter.ts` | COPY         | Retains the preset masks and the `beforeinput`, `keypress` and `paste` checks of `components/lib/keyfilter/KeyFilter.js`, written again as a hook.                   |
| `packages/vue/src/key-filter/key-filter.ts`   | COPY         | Retains the preset masks, modifier selection and the `keypress`, `paste`, `input` and composition handlers of `packages/primevue/src/keyfilter/KeyFilter.js`.        |

### L0b ProgressBar source disclosure

Ticket #265 (spec #167) closes the ProgressBar Phase 4 gap rows against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004). The frozen report `docs/architecture/research/phase4/batch2/progressbar.md` is unchanged; this section records the reclassification. Row numbers follow the report.

- **Rows 4, 5 and 7 (default value, indeterminate markup, label).** No framework has a default value. The label text is hidden without a value (Angular and Vue also at 0, as in Prime; React shows `0%`). Angular takes a `#content` template, React `displayValueTemplate`, Vue the default slot. React wraps the indeterminate value in a container.
- **Row 8 (color).** Angular `color` and `valueStyleClass`, React `color`. Vue has no such prop in PrimeVue.
- **Rows 9 and 10 (ARIA, attributes).** `aria-valuenow` follows `value` in both modes. PrimeNG's host `aria-level` is not copied. React spreads native attributes onto the root; Vue binds `ptmi('root')`; Angular was complete, and the deprecated `styleClass` is not carried.
- **Rows 12, 12a, 12b and 12c (`pt`, `ptOptions`, `unstyled`, `dt`).** Built on the core mechanisms of ADR-077 and ADR-085. The `ptOptions` row stays P until a global `pt` source exists (ADR-080). React has no per-instance `dt`.
- **Row 13 (styles).** React now consumes the Aura tokens under the preset key `progressbar` (ADR-067). The structural CSS moved to `@ultimate/uix-styles/progressbar` for all three (ADR-082).
- **Row 14 (React fill), reclassified N (reference defect).** PrimeReact 10.9.9 writes `Math.max(value, 2)` and the transparent fill in `ProgressBarBase.js` `inlineStyles`, which `ProgressBar.js` never applies. The rule is not copied: as in Angular and Vue, the fill is `value` percent wide and has no inline width without a value. At 0 the `0%` label is in the DOM but the zero-width fill clips it.
- **Evidence.** Unit tests in the three `packages/*/src/progress-bar/progress-bar.spec.*` files and `packages/uix-styles/test/progressbar.test.ts`; Chromium checks in `packages/{ng,react,vue}/e2e/progress-bar.spec.ts`. The unit tests were written with the code and can share its mistakes.
- **Not done here.** Firefox and WebKit were not run, and visual baselines were not regenerated.

#### Source comparison (ADR-064)

Comparison against the pinned archives (`primeng-21.1.9`, `primereact-10.9.9`, `primevue-4.5.5`, and `@primeuix/styles` 2.0.3).

| Ultimate file                                           | Source class | Comparison                                                                                                                                                                                                                |
| ------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ng/src/progress-bar/progress-bar.ts`          | COPY         | Keeps `packages/primeng/src/progressbar/progressbar.ts` template structure, host ARIA bindings, `unit`, `color`, and `valueStyleClass`; rewritten with signal inputs and `UBind` (`aria-level` and `styleClass` omitted). |
| `packages/react/src/progress-bar/progress-bar.tsx`      | COPY         | Keeps `components/lib/progressbar/ProgressBar.js` label rule, `displayValueTemplate`, `color`, inline fill width and indeterminate container; rewritten in TypeScript without the invalid-mode throw.                     |
| `packages/react/src/progress-bar/progress-bar-style.ts` | COPY         | Keeps the class map of `components/lib/progressbar/ProgressBarBase.js` with renamed classes; the CSS comes from `@ultimate/uix-styles/progressbar` (ADR-082).                                                             |
| `packages/vue/src/progress-bar/ProgressBar.vue`         | COPY         | Keeps `packages/primevue/src/progressbar/ProgressBar.vue` root ARIA bindings, `ptmi`/`ptm` sections, label visibility condition, and default slot; appends `unit` in the default label text.                              |
| `packages/vue/src/progress-bar/BaseProgressBar.ts`      | REFERENCE    | Shares `packages/primevue/src/progressbar/BaseProgressBar.vue` props (`value` default `null`, `showValue`, `mode`) in a `defineComponent` factory extending `createBaseComponent`; adds `unit`.                           |
| `packages/uix-styles/src/progressbar/index.ts`          | COPY         | `@primeuix/styles` 2.0.3 `src/progressbar/index.ts` rules with selectors adapted to Ultimate's DOM (`packages/themes/test/utils/g3a-port.mjs`).                                                                           |

### L0b MeterGroup source disclosure

Ticket #263 (spec #167) updates Angular, React and Vue against PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. The frozen report `docs/architecture/research/phase4/batch1/metergroup.md` is unchanged; the row-by-row record and browser measurements are in `docs/architecture/research/phase4/batch1/metergroup-ticket-263.md`.

- Angular and Vue pass `percentages` as cumulative raw sums and call the meter template or slot for every item, as their Prime baselines do.
- Angular fixes the host height after the first render of a vertical meter, as PrimeNG does.
- React registers the `metergroup` style key with structural CSS derived from `@primeuix/styles` 2.0.3 and exposes `aria-valuenow` as the raw sum, as PrimeReact does. Its template contexts preserve the pinned PrimeReact fields and PT uses PrimeReact's family-specific names.

### Messages (#262, React only)

Ticket #262 (spec #167) adds `UMessages` for React (`@ultimate/react/messages`), leaving 10 of the 11 historical Phase 4 `partial`/`missing` rows `complete` and row 10 (`ptOptions`) `partial` under ADR-080. The row-by-row record is `docs/architecture/research/phase4/batch2/messages-ticket-262.md`; the frozen report `messages.md` is unchanged. Angular and Vue remain `n/a` (PrimeNG removed plural `Messages` in v20 and PrimeVue does not ship it).

- **Source class (ADR-064):** `packages/react/src/messages/messages.tsx` (`adapted` from `primereact-10.9.9:components/lib/messages/Messages.js` and `UIMessage.js`; uses `@ultimate/uix-motion`'s `createMotion` instead of `react-transition-group`, and `@ultimate/react-core`'s `createPassThrough` / `useComponentBase` per ADR-077 and ADR-085), `packages/react/src/messages/messages-style.ts` (`adapted` from `MessagesBase.js`), `packages/react/src/messages/messages-icons.tsx` (`adapted` from the `infocircle`, `exclamationtriangle` and `timescircle` icons), `packages/react/src/messages/index.ts` and `packages/react/src/messages/messages.spec.tsx` (`authored`).
- **Manifest:** `docs/architecture/provenance/react.json`.
- **Framework-local style (ADR-082):** only React ships a Messages family, so there is no stylesheet for the three frameworks to share.
- **Reference defects not reproduced:** PrimeReact types `buttonIcon` while reading `buttonicon` (`createPassThrough` matches case-insensitively, so both work); `closeButtonProps` is absent from the API; class names emit `u-message*` matching `UMessage`.

### L0b Splitter source disclosure

Ticket #270 (spec #167) closes the Splitter Phase 4 gap rows against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004). Divergences are recorded in ADR-117. The frozen report `docs/architecture/research/phase4/batch3/splitter.md` is unchanged; the row-by-row record and browser check are in `docs/architecture/research/phase4/batch3/splitter-ticket-270.md`.

- The structural CSS moved from the three style modules to `@ultimate/uix-styles/splitter` (ADR-082), and React now consumes the Aura tokens through it (ADR-067).
- **Manifests:** `docs/architecture/provenance/{ng,react,vue,uix-styles}.json`. The eight Splitter files previously listed in `known-missing.json` now have records.

#### Splitter source comparison (ADR-064)

| Ultimate file                                   | Source class | Comparison                                                                                                                                                                         |
| ----------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ng/src/splitter/splitter.ts`          | COPY         | Retains the resize, keyboard repeat, state save/restore, nested detection and pass-through sections of `packages/primeng/src/splitter/splitter.ts`.                                |
| `packages/react/src/splitter/splitter.tsx`      | COPY         | Retains the resize, keyboard handling, state, separator ARIA and nested detection of `components/lib/splitter/Splitter.js`, rewritten with a `panels` prop.                        |
| `packages/vue/src/splitter/Splitter.vue`        | COPY         | Retains the drag, keyboard repeat, state, `resetState` and nested detection of `packages/primevue/src/splitter/Splitter.vue`.                                                      |
| `packages/vue/src/splitter/BaseSplitter.ts`     | COPY         | Retains the props of `packages/primevue/src/splitter/BaseSplitter.vue` and adds `panels`.                                                                                          |
| `packages/uix-styles/src/splitter/index.ts`     | COPY         | `@primeuix/styles` 2.0.3 `src/splitter/index.ts` rules with selectors adapted to Ultimate's DOM (`packages/themes/test/utils/g3b-port.mjs`).                                       |
| `packages/react/src/splitter/splitter-style.ts` | REFERENCE    | Imports `@ultimate/uix-styles/splitter` (ADR-082) and maps Ultimate DOM class slots vs `components/lib/splitter/SplitterBase.js`.                                                  |
| `packages/{ng,react,vue}/src/splitter/index.ts` | ORIGINAL     | Barrels that re-export Ultimate files only. The same-named pinned paths searched: `packages/primeng/src/splitter/`, `components/lib/splitter/`, `packages/primevue/src/splitter/`. |

### L0b ScrollPanel source disclosure

Ticket #268 (spec #167) updates Angular, React and Vue against PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. The frozen report `docs/architecture/research/phase4/batch2/scrollpanel.md` is unchanged; the row-by-row record and browser measurements are in `docs/architecture/research/phase4/batch2/scrollpanel-ticket-268.md`.

- `pt` section names follow each Prime baseline (ADR-077).
- State classes are skipped when `unstyled` in Angular and Vue, and added in React, as each baseline does.
- React's layout rules now follow PrimeReact's `ScrollPanelBase`; the shared stylesheet uses Ultimate's `scrollpanel` design tokens for colours.
- React's shared `scrollpanel` preset key registers the `dt()` values while the component identity remains `scroll-panel` (ADR-115).
- Angular's host `display: block` follows PrimeNG's `ScrollPanelStyle` and comes from the shared style module (ADR-115).
- Source classes (ADR-064), recorded in the ticket evidence file:
  - `packages/uix-styles/src/scrollpanel/index.ts`: COPY, `adapted`. Combines the pinned PrimeNG, PrimeReact and PrimeVue structural ScrollPanel rules under Ultimate selectors.
  - `packages/{ng,vue}/src/scroll-panel/scroll-panel-style.ts`: legacy G3-B entries, REFERENCE, `reference-derived`, kept unchanged under ADR-064 D6. Their active CSS now comes from the shared module, so these classifications describe history only.
  - `packages/react/src/scroll-panel/scroll-panel-style.ts`: COPY, `adapted` (ADR-064 rule 2: the class-map contract retains PrimeReact `ScrollPanelBase.js` expression).
  - `packages/{ng,react,vue}/src/scroll-panel/scroll-panel-gaps.spec.*`: ORIGINAL, `authored`.

Follow-up #344 changes the shared stylesheet in three Ultimate-authored ways:

- The host `display: block` rule has zero specificity, so a consumer class can replace it.
- The bar focus ring tokens are `scrollpanel.bar.focus.ring.*`, which resolve against the Aura preset.
- A bar with keyboard focus is shown (`.u-scroll-panel-bar:focus-visible`). This differs from the Prime baselines, where the bar shows only on hover or while scrolling, so the focus ring cannot be seen.

### L0b Steps source disclosure

Ticket #272 (spec #167) closes the Steps Phase 4 gap rows against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004). The frozen report `docs/architecture/research/phase4/batch7/steps.md` is unchanged; this table records the reclassification.

- **Angular `steps.ts`.** Adds `UStepsItem extends UMenuItem` (`styleClass`, `style`), the `styleClass`/`style` inputs, route-derived active state for `routerLink` items, Space activation and a roving tab stop. No `pt` wiring (ADR-077, PrimeNG Steps has none).
- **React `steps.tsx`.** Adds `UStepsItem` (`target`, `className`, `style`, `template`), native root attributes, `unstyled`, `pt`/`ptOptions`, the item index in the `command` payload, Space activation, and a roving tab stop. `steps-style.ts` uses the shared Aura-token CSS.
- **Vue `Steps.vue`.** Adds `update:activeStep`, function-valued `label`/`visible`/`disabled`, the `item` slot, item `class`/`style`, `pt` sections and root attributes through `ptmi`, Space activation and a roving tab stop.
- **Shared style (ADR-082).** The Steps CSS moved to `@ultimate/uix-styles/steps` (`packages/uix-styles/src/steps/index.ts`, recorded in `docs/architecture/provenance/uix-styles.json`); the three style modules keep only their class maps.
  - **ADR-064 §3 source comparison (`COPY`).** Compared against the pinned `@primeuix/styles` 2.0.3 `src/steps/index.ts` fixture (`packages/themes/test/fixtures/primeuix-styles-g3c1.json`, `modules.steps`) using `packages/themes/test/utils/g3c1-port.mjs`: 13 of the 14 upstream rule groups and all `dt('steps.*')` declarations are copied verbatim. The only differences are selector renames (`.p-` → `.u-`, `.p-disabled` → `.u-steps-item-disabled`), moving the focus-visible selector to `.u-steps-item:not(.u-steps-item-disabled) .u-steps-item-link:focus-visible` (`PX-C2`), omitting `.p-steps:not(.p-readonly) .p-steps-item { cursor: pointer; }` (`FX-C4`), and keeping the disabled rule without base `disabled` role styling (`PX-C1`).
- **Not done.** PrimeVue's step-change event and per-item `id`/`tabindex` are not in any report row.
- **Row-by-row reclassification (ticket rows only).** C = matches the pinned oracle or a recorded divergence, P = partial, N-A = not applicable, `—` = unchanged.

| Row | Capability                             | Angular | React | Vue | Evidence                                                                                 |
| --- | -------------------------------------- | ------- | ----- | --- | ---------------------------------------------------------------------------------------- |
| 2   | Flat model and active-index input      | —       | —     | C   | Vue keeps an internal `d_activeStep` that follows the prop                               |
| 3   | Active state follows interaction       | —       | —     | C   | Vue: click updates the step and emits `update:activeStep`                                |
| 6   | Per-item `command` callback            | —       | C     | —   | React payload includes `index`                                                           |
| 8   | Route-derived active state             | C       | —     | —   | Ng uses `Router.isActive` for `routerLink` items                                         |
| 10  | Function-valued fields                 | —       | —     | C   | Vue evaluates `label`, `visible` and `disabled`                                          |
| 11  | Custom per-item rendering              | N-A     | C     | C   | PrimeNG has no item template. React `item.template`, Vue `item` slot                     |
| 12  | Per-item icon                          | —       | C     | —   | React renders `item.icon`                                                                |
| 13  | Per-item class and style               | C       | C     | C   | Ng `styleClass`/`style`, React `className`/`style`, Vue `class`/`style`                  |
| 15  | Enter and Space activation             | C       | C     | C   | Space clicks the focused link and does not scroll                                        |
| 16  | Roving tab stop                        | C       | C     | C   | Focused, else active, else first enabled step                                            |
| 19  | Root id, aria-label, native attributes | C       | C     | C   | Ng: the host element carries them, as in PrimeNG                                         |
| 20  | Consumer root class and style          | C       | C     | C   | Ng `styleClass`/`style`, React and Vue root `class`/`style`                              |
| 22  | Aura token-driven styling              | C       | C     | C   | `packages/themes/test/steps-token-refs.test.ts`. The Ng and Vue gap was a false positive |
| 23  | `pt`                                   | —       | C     | C   | Sections for root, list, item, link, number and label                                    |
| 24  | `ptOptions`                            | —       | P     | P   | Instance options wired; global PT source remains deferred (ADR-080)                      |
| 25  | `unstyled`                             | C       | C     | C   | Component classes dropped, consumer classes kept                                         |
| 26  | Per-instance `dt`                      | C       | —     | C   | Scoped variables from the base component. PrimeReact has no `dt`                         |

### StyleClass (#273)

Ticket #273 (spec #167) adds `resizeSelector` to the Angular and Vue StyleClass directives. The row-by-row record is `docs/architecture/research/phase4/batch7/styleclass-ticket-273.md`; the frozen report `styleclass.md` is unchanged. React has no production change.

Ticket #345 makes both directives resolve `selector` with `getTargetElement` from `@ultimate/uix-utils/dom`, as both upstream directives do with its `@primeuix/utils` counterpart, so the classes below do not change.

| File                                          | Class (ADR-064)  | Comparison                                                                                                                                                       |
| --------------------------------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ng/src/style-class/style-class.ts`  | COPY (`adapted`) | `primeng-21.1.9:packages/primeng/src/styleclass/styleclass.ts`: same enter, leave, bind and unbind structure and the same outside-click and resize control flow. |
| `packages/vue/src/style-class/style-class.ts` | COPY (`adapted`) | `primevue-4.5.5:packages/primevue/src/styleclass/StyleClass.js`: same enter, leave, bind and unbind structure and the same resize control flow.                  |

- **Manifest:** `docs/architecture/provenance/ng.json` and `vue.json`.

### VirtualScroller (#278)

Ticket #278 (spec #167) closes the VirtualScroller Phase 4 gap rows against the pinned oracles PrimeNG 21.1.9, PrimeReact 10.9.9 and PrimeVue 4.5.5. No Prime package is a dependency (ADR-004). The frozen report `docs/architecture/research/phase4/batch7/virtualscroller.md` is unchanged; the reclassification is recorded here.

#### Source comparison (ADR-064)

Compared against the checksum-verified archives (`pnpm run vendor:fetch`).

| File                                                                          | Class (ADR-064)             | Comparison                                                                                                                                                                                                                                           |
| ----------------------------------------------------------------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ng/src/scroller/{scroller.ts,scroller-style.ts}`                    | COPY (`adapted`)            | `primeng-21.1.9:packages/primeng/src/scroller/scroller.ts`: same input names, content translation and spacer sizing, autoSize and template-context structure.                                                                                        |
| `packages/react/src/scroller/{scroller.tsx,scroller-style.ts}`                | COPY (`adapted`)            | `primereact-10.9.9:components/lib/virtualscroller/VirtualScroller.js`: same prop names, content translation, spacer sizing and loader flow.                                                                                                          |
| `packages/vue/src/scroller/{Scroller.vue,base-scroller.ts,scroller-style.ts}` | COPY (`adapted`)            | `primevue-4.5.5:packages/primevue/src/virtualscroller/{VirtualScroller.vue,BaseVirtualScroller.vue}`: same prop and slot names, content translation, spacer sizing and autoSize flow.                                                                |
| `packages/uix-data/src/virtualization/index.ts` (added helpers)               | COPY (`adapted`, ambiguity) | `resolveItemSize` and `calculateContentTranslate` follow Prime's `setContentPosition` structure; `calculateLazyRange` and `calculateScrollInViewPosition` differ from upstream (ADR-118). Classified `COPY` under ADR-064 Decision 2 ambiguity rule. |
| `packages/uix-styles/src/virtualscroller/index.ts`                            | COPY (`adapted`)            | Structural layout CSS moved from the three framework `scroller-style.ts` files into the shared module per ADR-082, alongside the ported `@primeuix/styles@2.0.3` loader token rules.                                                                 |

- **Deliberate divergence.** `scrollInView` always aligns the requested item (ADR-118).
- **Manifest:** `docs/architecture/provenance/{ng,react,vue,uix-data}.json`.
- **Row-by-row reclassification (ticket rows only).** C = matches the pinned oracle or a recorded divergence, P = partial, N = not applicable.

| Rows           | Capability                                                                     | Angular | React | Vue         |
| -------------- | ------------------------------------------------------------------------------ | ------- | ----- | ----------- |
| 2, 3, 5, 8, 11 | orientation, lazy page steps, loader control, loader markup, viewport size     | C       | C     | C           |
| 13             | `scrollInView` (ADR-118)                                                       | C       | C     | C           |
| 15             | native scroll event                                                            | C       | C     | C (already) |
| 16, 18–22      | index-change callback, debounce, appendOnly/inline, spacer, autoSize, tracking | C       | C     | C           |
| 23             | root id, class, style, attributes                                              | C       | C     | C (already) |
| 24, 26         | `pt`, `unstyled`                                                               | C       | C     | C           |
| 25             | `ptOptions` (no global `pt` source, ADR-080)                                   | P       | P     | P           |
| 27             | per-instance `dt`                                                              | C       | N     | C           |

- **Browser evidence.** `packages/{ng,react,vue}/e2e/scroller.spec.ts(x)` checks rows 2, 11, 13 and 21 in Chromium.
- **Reference defect.** The loader mask and icon-size tokens have no Aura token module and stay C.

### Terminal (#274)

Ticket #274 (spec #167) moves Terminal structural CSS into `@ultimate/uix-styles/terminal` (ADR-082), defaults Angular `autofocus` to `true` to match PrimeNG 21.1.9, aligns Vue and React `pt` section names with PrimeVue 4.5.5 and PrimeReact 10.9.9 (ADR-077), and updates metadata and inventory records. The row-by-row record is `docs/architecture/research/phase4/batch7/terminal-ticket-274.md`; the frozen report `terminal.md` is unchanged.

| File                                            | Class (ADR-064)  | Comparison                                                                                                                                      |
| ----------------------------------------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/uix-styles/src/terminal/index.ts`     | COPY (`adapted`) | `@primeuix/styles@2.0.3:src/terminal/index.ts`: adapted to Ultimate `.u-terminal*` selectors per GAP-064 G3-A (`g3a-port.mjs`, PX-A5 retained). |
| `packages/ng/src/terminal/terminal-style.ts`    | COPY (`adapted`) | Consumes `@ultimate/uix-styles/terminal` with the Angular class map.                                                                            |
| `packages/vue/src/terminal/terminal-style.ts`   | COPY (`adapted`) | Consumes `@ultimate/uix-styles/terminal` with the Vue class map.                                                                                |
| `packages/react/src/terminal/terminal-style.ts` | COPY (`adapted`) | Consumes `@ultimate/uix-styles/terminal` with canonical `.u-terminal-*` classes; `pt` section names follow PrimeReact 10.9.9.                   |

- **Manifest:** `docs/architecture/provenance/uix-styles.json`, `ng.json`, `vue.json` and `react.json`.

### Toast (#276)

Ticket #276 (spec #167) closes the open Phase 4 Toast rows in Angular, React and Vue, and extracts the shared Toast structural CSS into `@ultimate/uix-styles/toast` (ADR-082). The row-by-row record is `docs/architecture/research/phase4/batch7/toast-ticket-276.md`; the frozen report `docs/architecture/research/phase4/batch7/toast.md` is unchanged.

| File                                     | Class (ADR-064)  | Comparison                                                                                                                                                    |
| ---------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/uix-styles/src/toast/index.ts` | COPY (`adapted`) | `@primeuix/styles@2.0.3` `src/toast/index.ts`: selectors, `dt()` tokens and enter/leave keyframes adapted to Ultimate's `u-` prefix.                          |
| `packages/ng/src/toast/toast.ts`         | COPY (`adapted`) | `primeng-21.1.9` `toast/toast.ts`: adds templates, pause-on-hover, motion, `ZIndex`, `breakpoints`, duplicate suppression, `pt` bindings and `\|\|` zero-life |
| `packages/react/src/toast/toast.tsx`     | COPY (`adapted`) | `primereact-10.9.9` `toast/Toast.js`: adds `remove()`, `content`, pause-on-hover, motion, `Portal`, `useZIndex`, root attrs, `pt`/`ptOptions`, `unstyled`     |
| `packages/vue/src/toast/Toast.vue`       | COPY (`adapted`) | `primevue-4.5.5` `toast/Toast.vue`: adds `#message`/`#container`, pause-on-hover, `<transition-group>`, `UPortal`, `ZIndex`, `breakpoints`, `$attrs`, `pt`    |

- **Manifest:** `docs/architecture/provenance/uix-styles.json`, `ng.json`, `react.json` and `vue.json`. The `toast-style.ts` files are REFERENCE entries (shared CSS import plus Ultimate class slots); the `known-missing.json` rows for the files above are removed.
- **Behavior notes:** Angular and React restart the full life on mouse leave (PrimeNG, PrimeReact); Vue resumes the remaining time (PrimeVue). With `baseZIndex` 0, Angular and Vue layer from 1100 (Prime `zIndex.modal`) and React from the 1200 toast bucket.

### Timeline (#275)

Ticket #275 (spec #167) closes the historical Phase 4 Timeline gap rows across Angular, React, and Vue. The row-by-row reconciliation and Angular row 8 host probe record are in `docs/architecture/research/phase4/batch3/timeline-ticket-275.md`; the frozen report `timeline.md` is unchanged.

- **Recorded divergence (#346).** Angular `getBlockableElement()` returns the first event element, or the host when there are no events. PrimeNG 21.1.9 returns only `this.el.nativeElement.children[0]`, so an empty Timeline used as a `UBlockUI` `target` would throw. The host fallback is kept; `timeline.spec.ts` "row 7" pins it.

| File                                               | Class (ADR-064)                        | Comparison                                                                                                                                                                          |
| -------------------------------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/uix-styles/src/timeline/index.ts`        | COPY (`adapted`)                       | `@primeuix/styles@2.0.3` `timeline`: all 30 upstream rules including `left`/`right`/`alternate`/`bottom` alignment; shared by all three frameworks (ADR-082).                       |
| `packages/{ng,vue}/src/timeline/timeline-style.ts` | `reference-derived` (existing entries) | Locally authored classes consuming the shared CSS.                                                                                                                                  |
| `packages/react/src/timeline/timeline-style.ts`    | `reimplemented-with-reference`         | Locally authored classes with reference to `TimelineBase.js`, consuming the shared CSS.                                                                                             |
| `packages/ng/src/timeline/timeline.ts`             | COPY (`adapted`)                       | `primeng-21.1.9:packages/primeng/src/timeline/timeline.ts`: `value`/`align`/`layout`, `data-p`, `getBlockableElement()`, `UBind` `pt` sections and `host`/`root` `ptms`.            |
| `packages/ng/src/timeline/index.ts`                | `reimplemented-with-reference`         | Exports `UTimeline` standalone component.                                                                                                                                           |
| `packages/react/src/timeline/timeline.tsx`         | COPY (`adapted`)                       | `primereact-10.9.9:components/lib/timeline/Timeline.js`: `dataKey`, static-or-renderer slots `(item, index)`, `forwardRef` `getElement()`, root attrs, `pt`/`ptOptions`/`unstyled`. |
| `packages/react/src/timeline/index.ts`             | `reimplemented-with-reference`         | Exports `UTimeline`, `UTimelineHandle`, `UTimelineProps`, and `UTimelineSlot`.                                                                                                      |
| `packages/vue/src/timeline/BaseTimeline.ts`        | COPY (`adapted`)                       | `primevue-4.5.5:packages/primevue/src/timeline/BaseTimeline.vue`: `value`/`align`/`layout`/`dataKey` props on `createBaseComponent`.                                                |
| `packages/vue/src/timeline/Timeline.vue`           | COPY (`adapted`)                       | `primevue-4.5.5:packages/primevue/src/timeline/Timeline.vue`: `<ol>`/`<li>`, `dataKey`, `{ item, index }` slots, `#connector` slot, `data-p`, `ptmi`/`getPTOptions`.                |
| `packages/vue/src/timeline/index.ts`               | `reimplemented-with-reference`         | Exports `UTimeline` and `createBaseTimeline`.                                                                                                                                       |

- **Manifest:** `docs/architecture/provenance/ng.json`, `react.json`, `vue.json` and `uix-styles.json` (8 timeline entries removed from `known-missing.json`).

### Tooltip (#277)

- **Manifest:** `docs/architecture/provenance/{ng,react,vue,uix-utils}.json`.
- `packages/uix-utils/src/dom/methods/alignTooltip.ts` is Ultimate-written. It follows the side fallback order and arrow sides of the pinned PrimeNG and PrimeVue tooltips and retains none of their statements.
- The existing Angular, React and Vue tooltip entries record the ADR-119 additions. Their classifications are unchanged.

### Failing checks (#327)

- `packages/vue/scripts/validate-consumer-types.mjs` is Ultimate-authored validation tooling (not distributed source, no Prime-derived code). #327 reads the root `package.json` `packageManager` field and writes it into the temporary consumer `package.json` so validation uses the repository's pinned pnpm version.
- No provenance manifest entries or classifications changed.
