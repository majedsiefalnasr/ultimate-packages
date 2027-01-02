# GAP-094 backfill batch B03 evidence (#360)

- **Ticket:** [#360](https://github.com/majedsiefalnasr/ultimate-packages/issues/360) (child of [#349](https://github.com/majedsiefalnasr/ultimate-packages/issues/349), parent [#167](https://github.com/majedsiefalnasr/ultimate-packages/issues/167))
- **Branch / base:** `docs/360-provenance-b03` cut from `docs/349-provenance-backfill` at `f42b5e1dea4320eb7661eb8daa6cdb28fee4d91d` (matching `origin/docs/349-provenance-backfill` after B02 PR #359 merge)
- **Plan:** [2027-01-02-gap-094-backfill-plan.md](./2027-01-02-gap-094-backfill-plan.md)
- **Governing ADRs:** ADR-062, ADR-064 (including theme-screening clarification), ADR-065, ADR-072
- **Prior batch precedent:** [2027-01-02-gap-094-backfill-b01-evidence.md](./2027-01-02-gap-094-backfill-b01-evidence.md), [2027-01-02-gap-094-backfill-b02-evidence.md](./2027-01-02-gap-094-backfill-b02-evidence.md)

## Baseline and scope reconciliation (Gate 1)

Baseline ratchet before any edit:

- `pnpm run provenance:validate -- --base-ref origin/docs/349-provenance-backfill --known-missing docs/architecture/provenance/known-missing.json` exited 0 with **367** remaining (ng 90, react 128, vue 149; other 9 watched packages 0).
- Production/excluded counts: `ng` 289/198, `react` 288/193, `vue` 406/205; `ng-core` 42/19, `react-core` 41/21, `vue-core` 37/25, `themes` 90/0, `uix-data` 7/0, `uix-motion` 4/0, `uix-styled` 28/0, `uix-styles` 46/0, `uix-utils` 148/0.
- Strict `pnpm run provenance:validate` exited 1 with exactly 367 missing-entry failures and no classifier error.
- Live B03 candidates (directories `accordion`, `accordion-content`, `accordion-header`, `accordion-panel`) match the approved partition exactly: **17** paths (`ng` 2, `react` 3, `vue` 12).
- Existing accordion manifest entries already present at base (preserved untouched):
  - `packages/ng/src/accordion/accordion-style.ts` -> `src/accordion/index.ts` (`reference-derived`, G3-B port of `@primeuix/styles@2.0.3` accordion)
  - `packages/vue/src/accordion/accordion-style.ts` -> `src/accordion/index.ts` (`reference-derived`, G3-B port of `@primeuix/styles@2.0.3` accordion)

## Pinned vendor archives verified

All 8 archives from `docs/architecture/checksums.json` were verified by SHA-256 (read-only from `/Users/majedsiefalnasr/Documents/Work/Ultimate-Solutions-EGY/ultimate/.vendor-cache`, matching `checksums.json` exactly):

- `primeng@21.1.9` (`1e8c92cd663d5e36b0edd967177eb0a1302b760403d51d6c9ad3492a8c0a640c`)
- `primevue@4.5.5` (`f34c320efa3cab3f4f5dc2ace0e6159b61d4dda3af9176ee090da4ef199b546d`)
- `primereact@10.9.9` (`9598e1e3709641b13111a0b222db1430160ae47c08277d2037520482e0e78ecf`)
- `@primeuix/utils@0.7.2` (`ed1e149a417156fc2a670fdd206609c2a48f7df050fdb75e4d9684a4d5adda9b`)
- `@primeuix/styled@0.7.4` (`d2c73f64b0cdb7a9f4f3374fd2ae388f2f5a966757e3b891b4e7ccc57fbef43d`)
- `@primeuix/styles@2.0.3` (`e4f6ef614d2412c223560403c8b0c1bebe6ab07d8242470572310f3e23423403`)
- `@primeuix/motion@0.0.10` (`24f98f141735c0d8835e2027ea87c42bfc2757d9940992c594583fbc549c62d3`)
- `@primeuix/themes@2.0.3` (`e8989698e5f5036767c4fecb93e09c8bb8681d479d95bee86b2254f27fd10e99`)

Note: Local `.vendor-cache/` in this worktree contains complete, SHA-256-matching `primereact-10.9.9.tar.gz` (99,002,278 B) and `primevue-4.5.5.tar.gz` (4,426,627 B); the remaining 6 archives were read from the main checkout cache above without modifying either cache.

## Governing historical records

All 17 B03 files were added in `cbb4bf2d` (`2026-09-19`, `feat(ng,react,vue): add Accordion, Avatar, AvatarGroup, BlockUI, ButtonGroup, Card, Carousel (Phase C Batch 1)`). Later lineage-touching commits are mechanical only:

- `f146ea8c` (`2026-10-03`, GAP-082 typed Vue base factories): `BaseAccordion.ts`, `BaseAccordionPanel.ts`, `BaseAccordionHeader.ts`, `BaseAccordionContent.ts`
- `145ca818` (`2026-10-03`, GAP-082 readonly array prop typing): `BaseAccordion.ts`
- `ecdbf793` (`2026-10-13`, GAP-092 lint/format repair): `react/src/accordion/accordion.tsx`, `vue/src/accordion/Accordion.vue`, `vue/src/accordion-header/AccordionHeader.vue`

Governing retired spec and plan approved at `28ecdb8a` (`2026-09-17`):

- `28ecdb8a:docs/superpowers/specs/2026-09-17-phase-c-batch-1-migration-design.md` lines 99, 101, 146, 173 (Accordion all 3 frameworks; Vue 4-directory family container-first order `accordion -> accordionpanel -> accordionheader -> accordioncontent`; Angular/React single component target).
- `28ecdb8a:docs/superpowers/plans/2026-09-17-phase-c-batch-1-migration-implementation.md` lines 89, 206 (Accordion row: `accordion/` / `accordion/` / `accordion/`, `accordionpanel/`, `accordionheader/`, `accordioncontent/`).

## Per-file lineage and source comparison

Shorthands: `NG` = `primeng@21.1.9` (`packages/primeng/src/`), `R` = `primereact@10.9.9` (`components/lib/`), `V` = `primevue@4.5.5` (`packages/primevue/src/`).

### Angular (2 destinations, 2 rows)

**ng `accordion/accordion.ts`** (`cbb4bf2d`)

- `NG:accordion/accordion.ts`: retains the exact `multiple`-mode update statement sequence from `updateValue()` (upstream lines 572–592: `Array.isArray(...) ? [...] : []`, `indexOf`, `if (index !== -1) splice(index, 1) else push`), single-mode toggle to `undefined`, and `{ originalEvent: event, index }` payload shape for `onOpen`/`onClose` (upstream lines 216, 218). Reduced from upstream's 4-component DI family to a single data-model component (`panels: UAccordionPanel[]` + `#panelContent` template outlet); excludes `pt`/motion/custom-icons/roving arrow nav. **COPY (`adapted`)**.

**ng `accordion/index.ts`** (`cbb4bf2d`)

- `NG:accordion/public_api.ts`: upstream uses `export *` for `primeng/types/accordion`, `./accordion`, and `./style/accordionstyle`. Ultimate exports named `UAccordion` and types `UAccordionPanel`, `UAccordionTabEvent`, `UAccordionContentContext` from `./accordion` only (no retained re-export statements). **REFERENCE (`reimplemented-with-reference`)**.

### React (3 destinations, 5 rows)

**react `accordion/accordion-style.ts`** (`cbb4bf2d`)

- `R:accordion/AccordionBase.js`: shares `root`/`panel`/`header`/`toggleIcon`/`content` class-map role and basic header rules (`display: flex; align-items: center; cursor: pointer; user-select: none`), rewritten to `u-accordion*` / `data-u-*` / `useComponentBase` `{ css, classes }` shape. **REFERENCE (`reimplemented-with-reference`)**.
- `NG:accordion/style/accordionstyle.ts`: shares the `{ active, disabled }` class-predicate shape on `panel` only (upstream lines 31–37 vs `instance.active()`/`instance.disabled()`; upstream line 38 defines `header: 'p-accordionheader'` as a plain string), rewritten from `p-accordionpanel` to `u-accordion-panel`. **REFERENCE (`reimplemented-with-reference`)**.
- Note: Historical `cbb4bf2d:packages/ng/src/accordion/accordion-style.ts` had identical CSS and `classes` object (comments differ: 1,905 B vs 1,841 B) before G3-B replaced the NG/Vue style modules; Ultimate-internal history, not a separate vendor row.

**react `accordion/accordion.tsx`** (`cbb4bf2d`; `ecdbf793`)

- `R:accordion/Accordion.js`: shares controlled-vs-internal state duality (`value`/`defaultValue`/`onValueChange` vs `activeIndex`/`onTabChange`), `multiple` mode, `onTabOpen`/`onTabClose` callback names and `{ originalEvent, index }` payload shape, container-owned rendering, Enter/Space toggling, and header/content ARIA roles. Reduced from `AccordionTab` marker scanning to `panels: UAccordionPanel[]` data array. **REFERENCE (`reimplemented-with-reference`)**.
- `NG:accordion/accordion.ts`: retains the exact `multiple`-mode update statement sequence from `updateValue()` (upstream lines 575–582: `Array.isArray(currentValue) ? [...currentValue] : []`, `indexOf`, `if (index !== -1) splice(index, 1) else push`), which differs from PrimeReact `Accordion.js` line 67 (`indexes.filter((i) => i !== index) : [...indexes, index]`). **COPY (`adapted`)**.

**react `accordion/index.ts`** (`cbb4bf2d`)

- `R:accordion/package.json`: follows the B01/B02 React barrel convention. Upstream defines entry points only (`main`, `module`, `unpkg`, `types`, `sideEffects`); Ultimate exports named `UAccordion` and types `UAccordionPanel`, `UAccordionTabEvent`, `UAccordionProps` from `./accordion`. **REFERENCE (`reimplemented-with-reference`)**.

### Vue (12 destinations, 14 rows)

**vue `accordion-content/AccordionContent.vue`** (`cbb4bf2d`)

- `V:accordioncontent/AccordionContent.vue`: retains `inject: ["$pcAccordion", "$pcAccordionPanel"]`, `inheritAttrs: false`, `v-show="$pcAccordionPanel.active"`, `role="region"`, `:data-p-active="$pcAccordionPanel.active"`, inner `:class="cx('content')"` and `<slot></slot>`. Excludes `as`/`asChild`/`transition`/`contentWrapper`/PT/`id`/`aria-labelledby`. **COPY (`adapted`)**.

**vue `accordion-content/BaseAccordionContent.ts`** (`cbb4bf2d`; `f146ea8c`)

- `V:accordioncontent/BaseAccordionContent.vue`: shares component identity and no-props surface; wraps `createBaseComponent({ componentName: "accordion", styleModule: accordionStyleModule })` with no retained prop declarations or `provide()`. **REFERENCE (`reimplemented-with-reference`)**.

**vue `accordion-content/index.ts`** (`cbb4bf2d`)

- `V:accordioncontent/package.json`: follows B01/B02 Vue barrel convention (upstream entry-point metadata only; Ultimate exports `UAccordionContent` and `createBaseAccordionContent`). **REFERENCE (`reimplemented-with-reference`)**.

**vue `accordion-header/AccordionHeader.vue`** (`cbb4bf2d`; `ecdbf793`)

- `V:accordionheader/AccordionHeader.vue`: retains `inject: ["$pcAccordion", "$pcAccordionPanel"]`, `inheritAttrs: false`, default slot prop `:active="$pcAccordionPanel.active"`, `#toggleicon` slot with `aria-hidden="true"`, `:aria-expanded="$pcAccordionPanel.active"`, `:data-p-disabled`/`:data-p-active`, `onClick`, `onKeydown` checking `Enter`/`Space`/`NumpadEnter` with `event.preventDefault()`, and calling `this.$pcAccordion.updateValue(this.$pcAccordionPanel.value)`. Excludes `as`/`asChild`/ripple/PT/roving arrow keys/`selectOnFocus` activation/`id`/`aria-controls`. **COPY (`adapted`)**.

**vue `accordion-header/BaseAccordionHeader.ts`** (`cbb4bf2d`; `f146ea8c`)

- `V:accordionheader/BaseAccordionHeader.vue`: shares component identity and no-props surface; wraps `createBaseComponent({ componentName: "accordion", styleModule: accordionStyleModule })` with no retained prop declarations or `provide()`. **REFERENCE (`reimplemented-with-reference`)**.

**vue `accordion-header/index.ts`** (`cbb4bf2d`)

- `V:accordionheader/package.json`: follows B01/B02 Vue barrel convention (upstream entry-point metadata only; Ultimate exports `UAccordionHeader` and `createBaseAccordionHeader`). **REFERENCE (`reimplemented-with-reference`)**.

**vue `accordion-panel/AccordionPanel.vue`** (`cbb4bf2d`)

- `V:accordionpanel/AccordionPanel.vue`: retains `inject: ["$pcAccordion"]`, `inheritAttrs: false`, `active() { return this.$pcAccordion.isItemActive(this.value); }`, `:data-p-disabled="disabled"`, `:data-p-active="active"`, and `<slot></slot>`. Excludes `as`/`asChild`/PT/`data-pc-name`. **COPY (`adapted`)**.
- `V:accordionpanel/BaseAccordionPanel.vue`: retains `provide() { return { $pcAccordionPanel: this }; }` (moved from upstream `BaseAccordionPanel.vue` lines 27–32 into `AccordionPanel.vue`, omitting `$parentInstance: this`). **COPY (`adapted`)**.

**vue `accordion-panel/BaseAccordionPanel.ts`** (`cbb4bf2d`; `f146ea8c`)

- `V:accordionpanel/BaseAccordionPanel.vue`: retains `value: { type: [String, Number], default: undefined }` and `disabled: { type: Boolean, default: false }` declarations (2 retained prop declarations per B01/B02 owner decision). Excludes `as`/`asChild`; `provide()` moved to `AccordionPanel.vue`. **COPY (`adapted`)**.

**vue `accordion-panel/index.ts`** (`cbb4bf2d`)

- `V:accordionpanel/package.json`: follows B01/B02 Vue barrel convention (upstream entry-point metadata only; Ultimate exports `UAccordionPanel` and `createBaseAccordionPanel`). **REFERENCE (`reimplemented-with-reference`)**.

**vue `accordion/Accordion.vue`** (`cbb4bf2d`; `ecdbf793`)

- `V:accordion/Accordion.vue`: retains `d_value: this.value`, `watch: { value(newValue) { this.d_value = newValue; } }`, `isItemActive(value)`, `updateValue(newValue)` branching on `this.multiple`, `emits: ["update:value", "tab-open", "tab-close"]`, and `{ originalEvent: undefined, index }` payload. Changed: defensive `Array.isArray(this.d_value)` copy, single-mode collapse to `undefined` instead of `null`, drops `Number(newValue)` cast; excludes deprecated `activeIndex`/`AccordionTab`/`tab-click`/PT. **COPY (`adapted`)**.
- `V:accordion/BaseAccordion.vue`: retains `provide() { return { $pcAccordion: this }; }` (moved from upstream `BaseAccordion.vue` lines 44–49 into `Accordion.vue`, omitting `$parentInstance: this`). **COPY (`adapted`)**.

**vue `accordion/BaseAccordion.ts`** (`cbb4bf2d`; `f146ea8c`, `145ca818`)

- `V:accordion/BaseAccordion.vue`: retains `value`, `multiple`, `selectOnFocus` prop declarations (3 retained declarations; `value` typed as `PropType<string | number | readonly unknown[]>` after GAP-082). Excludes `lazy`/`tabindex`/`expandIcon`/`collapseIcon`/`activeIndex`; `provide()` moved to `Accordion.vue`. **COPY (`adapted`)**.

**vue `accordion/index.ts`** (`cbb4bf2d`)

- `V:accordion/package.json`: follows B01/B02 Vue barrel convention (upstream entry-point metadata only; Ultimate exports `UAccordion`, `createBaseAccordion`, and `accordionStyleModule`). **REFERENCE (`reimplemented-with-reference`)**.

## Source-boundary and theme screening (ADR-064)

The only style module in B03 is `packages/react/src/accordion/accordion-style.ts`. Its literal CSS declarations were screened against all 56 `public/themes/*/theme.css` files in `primereact@10.9.9`, all 4 `@primeuix/themes@2.0.3` accordion modules (`aura`, `lara`, `material`, `nora`), and `@primeuix/styles@2.0.3` `dist/accordion/index.mjs`:

- `@primeuix/styles@2.0.3` `dist/accordion/index.mjs`: uses `dt(...)` design tokens throughout; no hex or rem literals.
- `@primeuix/themes@2.0.3` (`aura`, `lara`, `material`, `nora`): zero matches for `#f8f9fa`, `#e9ecef`, `0.75rem 1.25rem`, `0.75rem`, `0.6`, or `0.5rem`. `material` (`package/dist/material/accordion/index.mjs`) contains `padding:"1.25rem"` and `padding:"0 1.25rem 1.25rem 1.25rem"`; `material` and `nora` contain `2px` on unrelated tokens. None of these creates a 3+ theme-only declaration combination.
- `primereact@10.9.9` `.p-accordion*` blocks across 56 themes:
  - `#f8f9fa`: 4 themes (`saga-blue`, `saga-green`, `saga-orange`, `saga-purple`) — used for default AND `.p-highlight` header background (not active-only change).
  - `#e9ecef`: 6 themes (`bootstrap4-light-blue`, `bootstrap4-light-purple`, `saga-*`) — used for `:hover` background (Ultimate uses it on `[data-u-active="true"]`).
  - `0.75rem 1.25rem`: 4 themes (`mdc-dark-deeppurple`, `mdc-dark-indigo`, `mdc-light-deeppurple`, `mdc-light-indigo`) — on `.p-accordion-content` only (headers in `mdc-*` use `1.25rem`).
  - `1.25rem`: 27/56 themes; `0.5rem`: 56/56 themes (`saga-*` and `mdc-*` use `margin-right: 0.5rem`, whereas Ultimate uses `margin-left: 0.5rem`).
  - `opacity: 0.6` and `gap: 2px`: 0/56 themes.
  - Themes containing all three of `#f8f9fa`, `#e9ecef`, and `1.25rem` (or `0.75rem 1.25rem`) in `.p-accordion*`: **0/56**.

**Screening verdict:** Negative. No distinctive isolated theme-only value and no combination of 3+ retained theme-only declarations on corresponding selectors co-occurring in a single theme family. No ADR-065 exception is needed.

## Proposed manifest rows (Gate 2)

**21 rows for 17 destinations:** 10 COPY (`adapted`), 11 REFERENCE (`reimplemented-with-reference`); `ng` 2, `react` 5, `vue` 14. Zero ORIGINAL, zero held.

| #   | Destination                                                  | Upstream (`originalPath`)                                         | Status                         | Class     |
| --- | ------------------------------------------------------------ | ----------------------------------------------------------------- | ------------------------------ | --------- |
| 1   | `packages/ng/src/accordion/accordion.ts`                     | `packages/primeng/src/accordion/accordion.ts`                     | `adapted`                      | COPY      |
| 2   | `packages/ng/src/accordion/index.ts`                         | `packages/primeng/src/accordion/public_api.ts`                    | `reimplemented-with-reference` | REFERENCE |
| 3   | `packages/react/src/accordion/accordion-style.ts`            | `components/lib/accordion/AccordionBase.js`                       | `reimplemented-with-reference` | REFERENCE |
| 4   | `packages/react/src/accordion/accordion-style.ts`            | `packages/primeng/src/accordion/style/accordionstyle.ts`          | `reimplemented-with-reference` | REFERENCE |
| 5   | `packages/react/src/accordion/accordion.tsx`                 | `components/lib/accordion/Accordion.js`                           | `reimplemented-with-reference` | REFERENCE |
| 6   | `packages/react/src/accordion/accordion.tsx`                 | `packages/primeng/src/accordion/accordion.ts`                     | `adapted`                      | COPY      |
| 7   | `packages/react/src/accordion/index.ts`                      | `components/lib/accordion/package.json`                           | `reimplemented-with-reference` | REFERENCE |
| 8   | `packages/vue/src/accordion-content/AccordionContent.vue`    | `packages/primevue/src/accordioncontent/AccordionContent.vue`     | `adapted`                      | COPY      |
| 9   | `packages/vue/src/accordion-content/BaseAccordionContent.ts` | `packages/primevue/src/accordioncontent/BaseAccordionContent.vue` | `reimplemented-with-reference` | REFERENCE |
| 10  | `packages/vue/src/accordion-content/index.ts`                | `packages/primevue/src/accordioncontent/package.json`             | `reimplemented-with-reference` | REFERENCE |
| 11  | `packages/vue/src/accordion-header/AccordionHeader.vue`      | `packages/primevue/src/accordionheader/AccordionHeader.vue`       | `adapted`                      | COPY      |
| 12  | `packages/vue/src/accordion-header/BaseAccordionHeader.ts`   | `packages/primevue/src/accordionheader/BaseAccordionHeader.vue`   | `reimplemented-with-reference` | REFERENCE |
| 13  | `packages/vue/src/accordion-header/index.ts`                 | `packages/primevue/src/accordionheader/package.json`              | `reimplemented-with-reference` | REFERENCE |
| 14  | `packages/vue/src/accordion-panel/AccordionPanel.vue`        | `packages/primevue/src/accordionpanel/AccordionPanel.vue`         | `adapted`                      | COPY      |
| 15  | `packages/vue/src/accordion-panel/AccordionPanel.vue`        | `packages/primevue/src/accordionpanel/BaseAccordionPanel.vue`     | `adapted`                      | COPY      |
| 16  | `packages/vue/src/accordion-panel/BaseAccordionPanel.ts`     | `packages/primevue/src/accordionpanel/BaseAccordionPanel.vue`     | `adapted`                      | COPY      |
| 17  | `packages/vue/src/accordion-panel/index.ts`                  | `packages/primevue/src/accordionpanel/package.json`               | `reimplemented-with-reference` | REFERENCE |
| 18  | `packages/vue/src/accordion/Accordion.vue`                   | `packages/primevue/src/accordion/Accordion.vue`                   | `adapted`                      | COPY      |
| 19  | `packages/vue/src/accordion/Accordion.vue`                   | `packages/primevue/src/accordion/BaseAccordion.vue`               | `adapted`                      | COPY      |
| 20  | `packages/vue/src/accordion/BaseAccordion.ts`                | `packages/primevue/src/accordion/BaseAccordion.vue`               | `adapted`                      | COPY      |
| 21  | `packages/vue/src/accordion/index.ts`                        | `packages/primevue/src/accordion/package.json`                    | `reimplemented-with-reference` | REFERENCE |

## Independent review (Gate 1)

A separate read-only reviewer checked the 17 destinations, their git histories, the governing `28ecdb8a` spec/plan lines, the verified vendor archives, the 21 proposed manifest rows, and the ADR-064 theme screening before any manifest edits. Verdict: **PASS WITH CORRECTIONS** (no holds, no owner decisions, no missed upstream sources, and no ADR-065 exception needed). Four factual/wording defects were flagged and corrected above:

1. Updated the local `.vendor-cache/` note to reflect the two complete SHA-256-matching archives (`primereact-10.9.9.tar.gz`, `primevue-4.5.5.tar.gz`) with no `.part` file.
2. Narrowed the `NG:accordion/style/accordionstyle.ts` predicate claim to `panel` only (line 38 `header` is a plain string).
3. Reworded the historical `cbb4bf2d:packages/ng/src/accordion/accordion-style.ts` comparison to identical CSS and `classes` object (comments differ).
4. Disclosed `padding:"1.25rem"` and `padding:"0 1.25rem 1.25rem 1.25rem"` in `@primeuix/themes@2.0.3` `package/dist/material/accordion/index.mjs`.

## Gate 2 result

The 21 reviewed rows above were appended (`ng` 2, `react` 5, `vue` 14; 10 `COPY`/`adapted`, 11 `REFERENCE`/`reimplemented-with-reference`) for 2, 3, and 12 destinations. Existing entries in `ng.json` (263), `react.json` (215), and `vue.json` (320) remain byte-identical prefixes; new totals are 265, 220, and 334. Exactly the 17 B03 paths were removed from `known-missing.json`: **367 → 350** (`ng` 90 → 88, `react` 128 → 125, `vue` 149 → 137). Zero held paths.

## Gate 3 — Local verification

Under Node 24.15.0, before commit:

- Strict `pnpm run provenance:validate` exited 1 as expected, with exactly 350 missing-entry failures (`ng` 88, `react` 125, `vue` 137) and zero classifier errors. Full set diff: `before=367`, `after=350`, `removed=17`, `added=0`; exact match with `known-missing.json` (`inAfterNotKm=0`, `inKmNotAfter=0`).
- Advisory ratchet `pnpm run provenance:validate -- --base-ref origin/docs/349-provenance-backfill --known-missing docs/architecture/provenance/known-missing.json` exited 0 with 350 remaining and `new=0` across all 12 watched packages.
- Manifest prefixes in `ng.json` (263), `react.json` (215), and `vue.json` (320) are byte-identical to `HEAD` (`f42b5e1d`); pure insertions only (`+12`, `+30`, `+84` lines) and 17 deletions in `known-missing.json`. Appended distinct destinations (17) equal the removed ratchet paths (17), and every appended row uses the four-field schema and cites this evidence record.
- Production/excluded snapshot across all 12 watched packages (via `classifyPackage` in `scripts/provenance/production-scope.mjs`): SHA-256 `2ac918fcd6c67d80c174dfa0cf715edf8c4c6304cc5d1675a2867e90caec0452`; zero source files touched.
- `pnpm exec prettier --check` on all 5 batch files and `git diff --check` passed.
- `pnpm install --frozen-lockfile`, `pnpm run build`, and `pnpm run test:scripts` exited 0 (415 passed, 0 failed, 0 cancelled, 0 skipped, 0 todo).

These are local checks. They do not establish CI results, PR approval, merge, or GAP-094 completion.
