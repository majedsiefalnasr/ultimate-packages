# GAP-094 backfill batch B04 evidence (#362)

- **Ticket:** [#362](https://github.com/majedsiefalnasr/ultimate-packages/issues/362) (child of [#349](https://github.com/majedsiefalnasr/ultimate-packages/issues/349), parent [#167](https://github.com/majedsiefalnasr/ultimate-packages/issues/167))
- **Branch / base:** `docs/362-provenance-b04` cut from `docs/349-provenance-backfill` at `9d8a3fa036bac33cdee879e4af0ab324d3c1ee4e` (matching `origin/docs/349-provenance-backfill` after B03 PR #361 merge)
- **Plan:** [2027-01-02-gap-094-backfill-plan.md](./2027-01-02-gap-094-backfill-plan.md)
- **Governing ADRs:** ADR-062, ADR-064 (including theme-screening clarification), ADR-065, ADR-072, ADR-112
- **Prior batch precedent:** [2027-01-02-gap-094-backfill-b01-evidence.md](./2027-01-02-gap-094-backfill-b01-evidence.md), [2027-01-02-gap-094-backfill-b02-evidence.md](./2027-01-02-gap-094-backfill-b02-evidence.md), [2027-01-02-gap-094-backfill-b03-evidence.md](./2027-01-02-gap-094-backfill-b03-evidence.md)

## Baseline and scope reconciliation (Gate 1)

Baseline ratchet before any edit:

- `pnpm run provenance:validate -- --base-ref origin/docs/349-provenance-backfill --known-missing docs/architecture/provenance/known-missing.json` exited 0 with **350** remaining (`ng` 88, `react` 125, `vue` 137; other 9 watched packages 0).
- Production/excluded counts: `ng` 289/198, `react` 288/193, `vue` 406/205; `ng-core` 42/19, `react-core` 41/21, `vue-core` 37/25, `themes` 90/0, `uix-data` 7/0, `uix-motion` 4/0, `uix-styled` 28/0, `uix-styles` 46/0, `uix-utils` 148/0.
- Baseline production/excluded snapshot SHA-256 (across all 12 watched packages via `classifyPackage` in `scripts/provenance/production-scope.mjs`): `e9635ab061f64e1baf3507203c1ae6e5301524c0791f0340019d3a6f388fca29`.
- Strict `pnpm run provenance:validate` exited 1 with exactly 350 missing-entry failures (`ng` 88, `react` 125, `vue` 137) and zero classifier errors.
- Live B04 candidates (directories `fieldset`, `panel`, `inplace`, `deferred-content`) match the approved partition exactly: **25** paths (`ng` 6, `react` 9, `vue` 10).
- Existing manifest entries in B04 directories already present at base (preserved untouched):
  - `ng.json` (3): `packages/ng/src/fieldset/fieldset-style.ts`, `packages/ng/src/inplace/inplace-style.ts`, `packages/ng/src/panel/panel-style.ts` (all `src/*/index.ts`, `reference-derived`).
  - `react.json` (2): `packages/react/src/deferred-content/deferred-content.tsx` (`components/lib/deferredcontent/DeferredContent.js`, `reference-derived`), `packages/react/src/deferred-content/index.ts` (`n/a`, `authored`).
  - `vue.json` (5): `packages/vue/src/fieldset/fieldset-style.ts`, `packages/vue/src/inplace/inplace-style.ts`, `packages/vue/src/panel/panel-style.ts` (all `src/*/index.ts`, `reference-derived`), `packages/vue/src/deferred-content/BaseDeferredContent.ts` (`n/a`, `authored`), `packages/vue/src/deferred-content/DeferredContent.vue` (`packages/primevue/src/deferredcontent/DeferredContent.vue`, `adapted`).
  - `uix-styles.json` (1): `packages/uix-styles/src/inplace/index.ts` (`src/inplace/index.ts`, `adapted`).

## Pinned vendor archives verified

All 8 archives from `docs/architecture/checksums.json` were verified by SHA-256 (matching `checksums.json` exactly). Local `.vendor-cache/` contains complete, matching `primevue-4.5.5.tar.gz` (4,426,627 B) and `primereact-10.9.9.tar.gz` (99,002,278 B); the remaining 6 archives were read read-only from `/Users/majedsiefalnasr/Documents/Work/Ultimate-Solutions-EGY/ultimate/.vendor-cache/`:

- `primeng@21.1.9` (`1e8c92cd663d5e36b0edd967177eb0a1302b760403d51d6c9ad3492a8c0a640c`, 6,803,562 B)
- `primevue@4.5.5` (`f34c320efa3cab3f4f5dc2ace0e6159b61d4dda3af9176ee090da4ef199b546d`, 4,426,627 B)
- `primereact@10.9.9` (`9598e1e3709641b13111a0b222db1430160ae47c08277d2037520482e0e78ecf`, 99,002,278 B)
- `@primeuix/utils@0.7.2` (`ed1e149a417156fc2a670fdd206609c2a48f7df050fdb75e4d9684a4d5adda9b`, 47,969 B)
- `@primeuix/styled@0.7.4` (`d2c73f64b0cdb7a9f4f3374fd2ae388f2f5a966757e3b891b4e7ccc57fbef43d`, 28,976 B)
- `@primeuix/styles@2.0.3` (`e4f6ef614d2412c223560403c8b0c1bebe6ab07d8242470572310f3e23423403`, 98,323 B)
- `@primeuix/motion@0.0.10` (`24f98f141735c0d8835e2027ea87c42bfc2757d9940992c594583fbc549c62d3`, 9,996 B)
- `@primeuix/themes@2.0.3` (`e8989698e5f5036767c4fecb93e09c8bb8681d479d95bee86b2254f27fd10e99`, 440,645 B)

Archive search across all 8 pinned archives confirmed `deferredcontent` exists only in `primevue@4.5.5` (`packages/primevue/src/deferredcontent/`) and `primereact@10.9.9` (`components/lib/deferredcontent/`); `primeng@21.1.9` has no `defer`/`deferredcontent` component (only showcase demo files `deferreddemo.ts`/`.scss`), and `@primeuix/{utils,styled,styles,motion,themes}` have zero hits for `deferred`.

## Governing historical records

Adding commits and later lineage-touching commits for all 25 B04 files:

- `c42f709d` (`2026-09-20`, `feat(ng,react,vue): add Chip, Divider, Fieldset, Galleria, Image, ImageCompare, Inplace (Phase C Batch 1)`): added all `fieldset/*` and `inplace/*` files across ng, react, vue.
- `5f1ddb8b` (`2026-09-20`, `feat(ng,react,vue): add Message, MeterGroup, Panel, ProgressBar, ProgressSpinner, ScrollPanel, ScrollTop (Phase C Batch 1)`): added all `panel/*` files across ng, react, vue.
- `be9f35e4` (`2026-09-20`, `feat(ng,react,vue): add Skeleton, Splitter, Tag, Terminal, Timeline, Toast, Toolbar, AnimateOnScroll, DeferredContent (Phase C Batch 1)`): added `packages/vue/src/deferred-content/index.ts`.
- `f146ea8c` (`2026-10-03`, `feat(vue): infer component prop types from typed base factories (GAP-082)`): `BaseFieldset.ts`, `BaseInplace.ts`, `BasePanel.ts`.
- `ecdbf793` (`2026-10-13`, `fix(quality): repair lint and format debt and add pre-commit checks (GAP-092)`): `ng/fieldset/fieldset.ts`, `ng/inplace/inplace.ts`, `ng/panel/panel.ts`, `react/fieldset/fieldset.tsx`, `react/panel/panel.tsx`.
- `b2322be0` (`2026-12-26`, `feat(inplace): close Phase 4 gap rows across all frameworks (#259)`): `ng/inplace/inplace.ts`, `react/inplace/index.ts`, `react/inplace/inplace-style.ts`, `react/inplace/inplace.tsx`, `vue/inplace/BaseInplace.ts`, `vue/inplace/Inplace.vue` (recorded ADR-112).
- `f758a09a` (`2026-12-26`, `fix(inplace): address review findings on React, provenance, and AI context (#259)`): `react/inplace/inplace-style.ts`, `react/inplace/inplace.tsx`.

Governing retired spec and plan approved at `28ecdb8a` (`2026-09-17`):

- `28ecdb8a:docs/superpowers/specs/2026-09-17-phase-c-batch-1-migration-design.md`:
  - Line 99: Fieldset, Inplace, Panel (all 3 frameworks, no qualification).
  - Line 106: DeferredContent (React, Vue only; Angular Unverified, excluded).
- `28ecdb8a:docs/superpowers/plans/2026-09-17-phase-c-batch-1-migration-implementation.md`:
  - Lines 215, 218, 221: Fieldset (`fieldset/`), Inplace (`inplace/`), Panel (`panel/`) across all 3 frameworks.
  - Line 234: DeferredContent (`deferredcontent/`, React and Vue only).
- Current ADR: `docs/architecture/DECISIONS.md:2679` (ADR-112, Inplace #259: omit deprecated Angular built-in close button, share structural CSS via `@ultimate/uix-styles/inplace`, keep React built-in close control).

## Per-file lineage and source comparison

Shorthands: `NG` = `primeng@21.1.9` (`packages/primeng/src/`), `R` = `primereact@10.9.9` (`components/lib/`), `V` = `primevue@4.5.5` (`packages/primevue/src/`), `S` = `@primeuix/styles@2.0.3` (`package/dist/`).

### Angular (6 destinations, 6 rows)

**ng `fieldset/fieldset.ts`** (`c42f709d`; `ecdbf793`)

- `NG:fieldset/fieldset.ts`: retains `id + '_header'`, `id + '_content'`, `role="region"`, `aria-controls`, `aria-expanded`, `aria-labelledby`, `legend`/`toggleable`/`collapsed`/`collapsedChange`, `cx('root', { toggleable })`/`legend`/`toggleButton`/`toggleIcon`/`legendLabel`/`contentContainer`/`content` slot hierarchy, `onKeyDown` checking `event.code === 'Enter' || event.code === 'Space'` (upstream lines 246–251), and `event.preventDefault()` in `toggle(event)` (upstream line 243). Rewritten with Angular signals (`toggledCollapsed`, `computed`). Excludes `<ng-template>` overrides, `pMotion`, `PlusIcon`/`MinusIcon` SVGs (uses `+`/`−`), `onBeforeToggle`/`onAfterToggle`, and `pt`/`pBind`. **COPY (`adapted`)**.

**ng `fieldset/index.ts`** (`c42f709d`)

- `NG:fieldset/public_api.ts`: upstream uses `export *` for `primeng/types/fieldset`, `./fieldset`, `./style/fieldsetstyle`. Ultimate exports named `UFieldset` from `./fieldset` only. **REFERENCE (`reimplemented-with-reference`)**.

**ng `inplace/inplace.ts`** (`c42f709d`; `ecdbf793`; `b2322be0`)

- `NG:inplace/inplace.ts`: retains `onActivateClick` / `onDeactivateClick` (`if (!this.preventClick()) ...`), `activate(event?)` / `deactivate(event?)` control flow (upstream lines 147–178), `onKeydown` checking `event.code === 'Enter'` with `event.preventDefault()` (upstream lines 180–185), `context: { closeCallback: onDeactivateClick.bind(this) }`, `@ContentChild("content", { descendants: false })`, `host: { "[attr.aria-live]": "'polite'" }`, `[attr.data-p-disabled]="disabled()"`, and `UInplaceContentContext`. Uses `linkedSignal` and `UBind` for `ptm` (`b2322be0`). Excludes deprecated `closable`/`closeIcon`/`closeAriaLabel`/`closeicon`/built-in `p-button` (ADR-112) and marker components. **COPY (`adapted`)**.

**ng `inplace/index.ts`** (`c42f709d`)

- `NG:inplace/public_api.ts`: upstream uses `export *` across 3 modules. Ultimate exports named `UInplace` and type `UInplaceContentContext` from `./inplace`. **REFERENCE (`reimplemented-with-reference`)**.

**ng `panel/panel.ts`** (`5f1ddb8b`; `ecdbf793`)

- `NG:panel/panel.ts`: retains `id + '-titlebar'`, `id + '_header'`, `id + '_content'`, `role="region"`, `aria-controls`, `aria-expanded`, `aria-labelledby`, `header`/`toggleable`/`collapsed`/`showHeader` (line 184), `collapsedChange`/`onBeforeToggle`/`onAfterToggle` outputs, `{ originalEvent: event, collapsed }` payload shape, `onBeforeToggle.emit(...)` before state flip (line 316) and `onAfterToggle.emit(...)` after (line 361 in `onToggleDone`), and `u-button` with `severity="secondary"`, `[text]="true"`, `[rounded]="true"` (lines 54–56), `pi pi-plus`/`pi pi-minus`. Rewritten with signals; excludes `<ng-template>` overrides, `toggler: 'header'`, `pMotion`, `getBlockableElement()`. **COPY (`adapted`)**.

**ng `panel/index.ts`** (`5f1ddb8b`)

- `NG:panel/public_api.ts`: upstream uses `export *` across 3 modules. Ultimate exports named `UPanel` from `./panel`. **REFERENCE (`reimplemented-with-reference`)**.

### React (9 destinations, 14 rows)

**react `fieldset/fieldset-style.ts`** (`c42f709d`)

- `R:fieldset/FieldsetBase.js`: shares `root` (`p-fieldset p-component` + `toggleable` predicate -> `u-fieldset u-component` + `u-fieldset-toggleable`), `legend`, `content` class-map role; CSS is locally authored (`var(--u-fieldset-border-color, #dee2e6)`). **REFERENCE (`reimplemented-with-reference`)**.
- `NG:fieldset/style/fieldsetstyle.ts`: retains the exact cross-framework class-key set (`root`, `legend`, `legendLabel`, `toggleButton`, `toggleIcon`, `contentContainer`, `content`) absent from PrimeReact `FieldsetBase.js` (which uses `toggleableContent`, `togglericon`, `legendTitle`, `transition`), rewritten from `p-fieldset-*` to `u-fieldset-*`. Note: PrimeVue `packages/primevue/src/fieldset/style/FieldsetStyle.js` defines the same class-key set without PrimeNG's `p-fieldset-collapsed` predicate. **COPY (`adapted`)**.

**react `fieldset/fieldset.tsx`** (`c42f709d`; `ecdbf793`)

- `R:fieldset/Fieldset.js`: retains exact controlled/uncontrolled expression `const collapsed = toggleable ? (onToggle ? collapsedProp : collapsedState) : false;` (upstream line 18), `headerId`/`contentId` suffix pattern (`_header`/`_content`, lines 21–22), `{ originalEvent: event, value: next }` payload (lines 39–42), `event.preventDefault()` (line 46), `onKeyDown` checking `Enter`/`NumpadEnter`/`Space` (line 72), and `role="region"`/`aria-controls`/`aria-expanded`/`aria-labelledby`. Excludes `CSSTransition`, `Ripple`, `PlusIcon`/`MinusIcon` SVGs (uses `+`/`−`). **COPY (`adapted`)**.

**react `fieldset/index.ts`** (`c42f709d`)

- `R:fieldset/package.json`: follows B01–B03 React barrel convention (upstream defines entry points only; Ultimate exports `UFieldset` and `UFieldsetProps`). **REFERENCE (`reimplemented-with-reference`)**.

**react `inplace/inplace-style.ts`** (`c42f709d`; `b2322be0`; `f758a09a`)

- `R:inplace/InplaceBase.js`: retains `root` (`u-inplace u-component`, `u-inplace-closable` predicate), `display`, `content`, and `closeButton` (`u-inplace-content-close`) class map (upstream lines 4–15). **COPY (`adapted`)**.
- `S:inplace/index.mjs`: imports shared structural CSS from `@ultimate/uix-styles/inplace` (ADR-082, ADR-112) and lines 11–13 directly retain `@primeuix/styles@2.0.3` `inplace` `dt('inplace.*')` declarations (`padding`, `border-radius`, 4-property `transition`, `:hover`, `:focus-visible` ring) adapted to `.u-inplace-content-close`. **COPY (`adapted`)**.

**react `inplace/inplace.tsx`** (`c42f709d`; `b2322be0`; `f758a09a`)

- `R:inplace/Inplace.js`: retains exact `active` expression (`onToggle ? activeProp : activeState`), `open`/`close` control flow (upstream lines 31–63: `disabled` guard, `onOpen`/`onClose`, `onToggle({ originalEvent, value })` vs `setActiveState`), `onDisplayKeyDown` checking `Enter`/`NumpadEnter`/`Space` with `event.preventDefault()` (lines 65–70), `useUpdateEffect`, `useImperativeHandle` (`getElement: () => rootRef.current`, line 144), `closable`/`closeIcon`/`closeAriaLabel`/`tabIndex`/`ariaLabel`, `role="button"`, `aria-live="polite"`, `UTimesIcon`, and `ptm("root"|"display"|"content"|"closeButton")`. Excludes `InplaceDisplay`/`InplaceContent` markers (ADR-112). **COPY (`adapted`)**.
- `NG:inplace/inplace.ts`: shares `preventClick` prop/guard (Ultimate lines 25, 67, 100, 148, 153 vs upstream lines 97, 148, 152) and `data-p-disabled` attribute on the display element (Ultimate line 178 vs upstream line 38), both absent from PrimeReact `Inplace.js`. **REFERENCE (`reimplemented-with-reference`)**.

**react `inplace/index.ts`** (`c42f709d`; `b2322be0`)

- `R:inplace/package.json`: follows B01–B03 React barrel convention (upstream defines entry points only; Ultimate exports `UInplace`, `UInplaceHandle`, `UInplaceProps`). **REFERENCE (`reimplemented-with-reference`)**.

**react `panel/panel-style.ts`** (`5f1ddb8b`)

- `R:panel/PanelBase.js`: shares `root`, `header`, `title`, `content`, `footer` class-map role and basic header/title flex and `line-height: 1` rules; CSS is locally authored (`var(--u-panel-border-color, #dee2e6)`). **REFERENCE (`reimplemented-with-reference`)**.
- `NG:panel/style/panelstyle.ts`: retains `headerActions` (`u-panel-header-actions`) and `contentContainer` (`u-panel-content-container`) class-map keys absent from PrimeReact `PanelBase.js` (which uses `icons`, `toggler`, `togglerIcon`, `toggleableContent`, `transition`), rewritten from `p-panel-*` to `u-panel-*`. Note: PrimeVue `packages/primevue/src/panel/style/PanelStyle.js` defines the same class-key set without PrimeNG's extra state/iconPos predicates. **COPY (`adapted`)**.

**react `panel/panel.tsx`** (`5f1ddb8b`; `ecdbf793`)

- `R:panel/Panel.js`: retains `headerId`/`contentId` suffix pattern (`_header`/`_content`, lines 21–22), `onToggle ? collapsedProp : collapsedState` controlled/uncontrolled selection (upstream line 20 wraps this in `props.toggleable ? (...) : false`; Ultimate checks `!toggleable || !collapsed` at line 92), `onToggle?.({ originalEvent: event, value: next })` (lines 42–46), `role="region"`/`aria-controls`/`aria-expanded`/`aria-labelledby`. Excludes `icons`/custom header/footer render-props and `CSSTransition`. **COPY (`adapted`)**.
- `NG:panel/panel.ts`: shares `showHeader` prop (Ultimate lines 10, 40, 69 vs upstream lines 45, 184), `UButton` toggle attributes `severity="secondary" text rounded` (Ultimate lines 78–81 vs upstream lines 54–56), and `headerActions`/`contentContainer` section names, all absent from PrimeReact `Panel.js`. **REFERENCE (`reimplemented-with-reference`)**.

**react `panel/index.ts`** (`5f1ddb8b`)

- `R:panel/package.json`: follows B01–B03 React barrel convention (upstream defines entry points only; Ultimate exports `UPanel` and `UPanelProps`). **REFERENCE (`reimplemented-with-reference`)**.

### Vue (10 destinations, 15 rows)

**vue `deferred-content/index.ts`** (`be9f35e4`)

- `V:deferredcontent/package.json`: follows B01–B03 Vue barrel convention (upstream defines entry points only; Ultimate exports `UDeferredContent` from `./DeferredContent.vue`). **REFERENCE (`reimplemented-with-reference`)**.

**vue `fieldset/BaseFieldset.ts`** (`c42f709d`; `f146ea8c`)

- `V:fieldset/BaseFieldset.vue`: retains `legend`, `toggleable`, `collapsed` prop declarations and `createBaseComponent({ componentName: "fieldset", styleModule: fieldsetStyleModule })` configuration, wrapped in `createBaseFieldset()` factory (GAP-082). Excludes `toggleButtonProps` and `provide()`. **COPY (`adapted`)**.

**vue `fieldset/Fieldset.vue`** (`c42f709d`)

- `V:fieldset/Fieldset.vue`: retains `inheritAttrs: false`, `emits: ["update:collapsed", "toggle"]`, `d_collapsed: this.collapsed`, `watch: { collapsed(newValue) { this.d_collapsed = newValue; } }`, `toggle(event)` emitting `update:collapsed` and `{ originalEvent: event, value: this.d_collapsed }`, `onKeyDown(event)` checking `Enter`/`NumpadEnter`/`Space`, and template `role="region"`, `:aria-controls="contentId"`, `:aria-expanded="!d_collapsed"`, `:aria-labelledby="headerId"`. Excludes `<transition name="p-collapsible">`, `v-ripple`, custom slots, `PlusIcon`/`MinusIcon` SVGs (uses `+`/`−`). **COPY (`adapted`)**.

**vue `fieldset/index.ts`** (`c42f709d`)

- `V:fieldset/package.json`: follows B01–B03 Vue barrel convention (upstream defines entry points only; Ultimate exports `UFieldset` and `createBaseFieldset`). **REFERENCE (`reimplemented-with-reference`)**.

**vue `inplace/BaseInplace.ts`** (`c42f709d`; `f146ea8c`; `b2322be0`)

- `V:inplace/BaseInplace.vue`: retains `active`, `disabled`, `displayProps` prop declarations wrapped in `createBaseInplace()` factory (GAP-082). Excludes `provide()`. **COPY (`adapted`)**.
- `NG:inplace/inplace.ts`: shares `preventClick` boolean prop (Ultimate line 15 vs upstream line 97), absent from PrimeVue `BaseInplace.vue`. **REFERENCE (`reimplemented-with-reference`)**.

**vue `inplace/Inplace.vue`** (`c42f709d`; `b2322be0`)

- `V:inplace/Inplace.vue`: retains `inheritAttrs: false`, `emits: ["open", "close", "update:active"]`, `d_active: this.active`, `watch: { active(newValue) { this.d_active = newValue; } }`, `open(event)`/`close(event)` statements, `aria-live="polite"`, `tabindex="0"`, `role="button"`, `:data-p-disabled="disabled"`, `@keydown.enter`, `<slot name="display">`, `<slot name="content" :closeCallback="close" />`, `ptmi('root')`/`ptm('content')`/`ptm('display')`, and `$refs.display?.focus?.()` (adapted from `setTimeout` to `$nextTick`). **COPY (`adapted`)**.
- `NG:inplace/inplace.ts`: shares `preventClick` click-activation guard (`onDisplayClick`, Ultimate lines 54–56 vs upstream `onActivateClick` lines 147–149), absent from PrimeVue `Inplace.vue`. **REFERENCE (`reimplemented-with-reference`)**.

**vue `inplace/index.ts`** (`c42f709d`)

- `V:inplace/package.json`: follows B01–B03 Vue barrel convention (upstream defines entry points only; Ultimate exports `UInplace` and `createBaseInplace`). **REFERENCE (`reimplemented-with-reference`)**.

**vue `panel/BasePanel.ts`** (`5f1ddb8b`; `f146ea8c`)

- `V:panel/BasePanel.vue`: retains `header`, `toggleable`, `collapsed` prop declarations wrapped in `createBasePanel()` factory (GAP-082). Excludes `toggleButtonProps` and `provide()`. **COPY (`adapted`)**.
- `NG:panel/panel.ts`: shares `showHeader` boolean prop (`default: true`, Ultimate line 19 vs upstream line 184), absent from PrimeVue `BasePanel.vue`. **REFERENCE (`reimplemented-with-reference`)**.

**vue `panel/Panel.vue`** (`5f1ddb8b`)

- `V:panel/Panel.vue`: retains `inheritAttrs: false`, `components: { UButton }`, `d_collapsed: this.collapsed`, `watch: { collapsed(newValue) { this.d_collapsed = newValue; } }`, `UButton` composition (upstream binds `Button` with `v-bind="toggleButtonProps"`, `Panel.vue:10-11`; the literal `severity`/`text`/`rounded` values come from `BasePanel.vue`, below), `:aria-controls="contentId"`, `:aria-expanded="!d_collapsed"`, `role="region"`, `:aria-labelledby="headerId"`, `header`/`footer`/default slots. Excludes `<transition name="p-collapsible">`, the `ripple` directive registration, custom icon/header/footer override slots. **COPY (`adapted`)**.
- `NG:panel/panel.ts`: shares `showHeader` conditional header visibility (Ultimate line 3 vs upstream lines 45, 184) and the `before-toggle` / `after-toggle` event names and `{ originalEvent: event, collapsed }` payload shape (PrimeNG `onBeforeToggle` lines 230, 316 and `onAfterToggle` lines 237, 360–362) rather than PrimeVue's single `toggle` event. **REFERENCE (`reimplemented-with-reference`)**.
- `V:panel/BasePanel.vue`: `Panel.vue` shares the `severity="secondary" text rounded` button values declared upstream as `toggleButtonProps` defaults (lines 16–18). **REFERENCE (`reimplemented-with-reference`)**. Only the public prop names and default values are shared; the upstream object literal and default factory are not retained. Added by the author after the Gate 1 review, so it was not covered by that review; reviewed separately afterwards (PASS WITH CORRECTIONS, applied to this record).

**vue `panel/index.ts`** (`5f1ddb8b`)

- `V:panel/package.json`: follows B01–B03 Vue barrel convention (upstream defines entry points only; Ultimate exports `UPanel` and `createBasePanel`). **REFERENCE (`reimplemented-with-reference`)**.

## Source-boundary and theme screening (ADR-064)

All three React style modules (`fieldset-style.ts`, `inplace-style.ts`, `panel-style.ts`) were screened against **all 56 PrimeReact 10.9.9 `public/themes/*/theme.css` files** and **all 4 `@primeuix/themes@2.0.3` families** (`aura`, `lara`, `material`, `nora`) at the exact CSS `selector { property: value }` declaration level:

- **`packages/react/src/fieldset/fieldset-style.ts`**:
  - `.p-fieldset { border: 1px solid #dee2e6 }` → 7/56 PrimeReact themes (`bootstrap4-light-{blue,purple}`, `nano`, `saga-{blue,green,orange,purple}`); generic Bootstrap gray border.
  - `.p-fieldset { border-radius: 6px }` → 20/56 PrimeReact themes (`lara-*`, `soho-*`, `viva-*`); generic radius.
  - `.p-fieldset { padding: 0 1.25rem 1.25rem 1.25rem }` → **0/56** PrimeReact themes (note: appears in `@primeuix/themes@2.0.3` `package/dist/material/fieldset/index.mjs`, not a PrimeReact theme and also shared by `material/{accordion,fileupload,panel}/index.mjs`).
  - `.p-fieldset-legend { padding: 0 0.5rem }` → 0/56; `.p-fieldset-content { padding-top: 1rem }` → 0/56; `.p-fieldset-toggleable .p-fieldset-legend a { padding: 0.5rem }` → 0/56.
  - `.u-fieldset-legend-label { font-weight: 700 }` → 27/56 PrimeReact themes on the corresponding `.p-fieldset-legend` selector; generic weight shared across several families.
  - **Result: negative** (at most 2 corresponding declarations match any single theme, `border-radius` and legend `font-weight` in `lara` and `soho`; no isolated distinctive theme-only value and no 3-declaration single-family combination). Rechecked at Gate 3 over all 56 themes with `var()` fallbacks resolved, for all three style modules: no 3-declaration combination occurs within one family only.
- **`packages/react/src/inplace/inplace-style.ts`**:
  - Imports `@ultimate/uix-styles/inplace` (`@primeuix/styles@2.0.3`, admissible).
  - Local additions (`.u-inplace-closable .u-inplace-content { display: inline-flex; align-items: center; gap: 0.5rem }`, `.u-inplace-content-close` `border: 1px solid transparent` + `dt('inplace.*')` declarations) → **0/56** PrimeReact themes and **0/4** `@primeuix/themes@2.0.3` inplace modules.
  - **Result: negative**.
- **`packages/react/src/panel/panel-style.ts`**:
  - Exact `.p-panel` selector: `.p-panel { border-radius: 6px }` → 2/56 PrimeReact themes (`viva-dark`, `viva-light`); neither carries any other matching `panel-style.ts` declaration. `.p-panel { border: 1px solid #dee2e6 }` → 0/56; `.p-panel-footer { border-top: 1px solid #dee2e6 }` → 0/56 (note: descendant `.p-panel .p-panel-{header,content,footer}` carries `border: 1px solid #dee2e6` in 7/56 themes — `bootstrap4-light-{blue,purple}`, `nano`, `saga-{blue,green,orange,purple}` — separate from the 19-theme combo below).
  - Corresponding descendant-selector declarations:
    - `.p-panel.p-panel-toggleable .p-panel-header { padding: 0.75rem 1.25rem }` → 19/56 PrimeReact themes (`lara`, `soho`, `tailwind`).
    - `.p-panel .p-panel-header .p-panel-title { font-weight: 700 }` → 27/56 PrimeReact themes (`lara`, `luna`, `nova`, `rhea`, `soho`, `tailwind`).
    - `.p-panel .p-panel-footer { padding: 0.75rem 1.25rem }` → 19/56 PrimeReact themes (`lara`, `soho`, `tailwind`).
  - `.p-panel-content { padding: 0 1.25rem 1.25rem 1.25rem }` → **0/56** PrimeReact themes (note: appears in `@primeuix/themes@2.0.3` `package/dist/material/panel/index.mjs`, not a PrimeReact theme).
  - Co-occurrence of the 3 matching declarations (`header padding: 0.75rem 1.25rem` + `title font-weight: 700` + `footer padding: 0.75rem 1.25rem`): occurs in **19/56 themes spanning 3 distinct theme families** (`lara` 16, `soho` 2, `tailwind` 1), NOT a single theme family.
  - **Result: negative under ADR-064 §3** (no isolated distinctive theme-only value; the 3-declaration overlap spans 3 families rather than one).

## Proposed manifest rows (Gate 2)

|   # | Destination                                     | `originalPath`                                         | `modificationStatus`           | Class     |
| --: | ----------------------------------------------- | ------------------------------------------------------ | ------------------------------ | --------- |
|   1 | `packages/ng/src/fieldset/fieldset.ts`          | `packages/primeng/src/fieldset/fieldset.ts`            | `adapted`                      | COPY      |
|   2 | `packages/ng/src/fieldset/index.ts`             | `packages/primeng/src/fieldset/public_api.ts`          | `reimplemented-with-reference` | REFERENCE |
|   3 | `packages/ng/src/inplace/inplace.ts`            | `packages/primeng/src/inplace/inplace.ts`              | `adapted`                      | COPY      |
|   4 | `packages/ng/src/inplace/index.ts`              | `packages/primeng/src/inplace/public_api.ts`           | `reimplemented-with-reference` | REFERENCE |
|   5 | `packages/ng/src/panel/panel.ts`                | `packages/primeng/src/panel/panel.ts`                  | `adapted`                      | COPY      |
|   6 | `packages/ng/src/panel/index.ts`                | `packages/primeng/src/panel/public_api.ts`             | `reimplemented-with-reference` | REFERENCE |
|   7 | `packages/react/src/fieldset/fieldset-style.ts` | `components/lib/fieldset/FieldsetBase.js`              | `reimplemented-with-reference` | REFERENCE |
|   8 | `packages/react/src/fieldset/fieldset-style.ts` | `packages/primeng/src/fieldset/style/fieldsetstyle.ts` | `adapted`                      | COPY      |
|   9 | `packages/react/src/fieldset/fieldset.tsx`      | `components/lib/fieldset/Fieldset.js`                  | `adapted`                      | COPY      |
|  10 | `packages/react/src/fieldset/index.ts`          | `components/lib/fieldset/package.json`                 | `reimplemented-with-reference` | REFERENCE |
|  11 | `packages/react/src/inplace/inplace-style.ts`   | `components/lib/inplace/InplaceBase.js`                | `adapted`                      | COPY      |
|  12 | `packages/react/src/inplace/inplace-style.ts`   | `@primeuix/styles@2.0.3 inplace`                       | `adapted`                      | COPY      |
|  13 | `packages/react/src/inplace/inplace.tsx`        | `components/lib/inplace/Inplace.js`                    | `adapted`                      | COPY      |
|  14 | `packages/react/src/inplace/inplace.tsx`        | `packages/primeng/src/inplace/inplace.ts`              | `reimplemented-with-reference` | REFERENCE |
|  15 | `packages/react/src/inplace/index.ts`           | `components/lib/inplace/package.json`                  | `reimplemented-with-reference` | REFERENCE |
|  16 | `packages/react/src/panel/panel-style.ts`       | `components/lib/panel/PanelBase.js`                    | `reimplemented-with-reference` | REFERENCE |
|  17 | `packages/react/src/panel/panel-style.ts`       | `packages/primeng/src/panel/style/panelstyle.ts`       | `adapted`                      | COPY      |
|  18 | `packages/react/src/panel/panel.tsx`            | `components/lib/panel/Panel.js`                        | `adapted`                      | COPY      |
|  19 | `packages/react/src/panel/panel.tsx`            | `packages/primeng/src/panel/panel.ts`                  | `reimplemented-with-reference` | REFERENCE |
|  20 | `packages/react/src/panel/index.ts`             | `components/lib/panel/package.json`                    | `reimplemented-with-reference` | REFERENCE |
|  21 | `packages/vue/src/deferred-content/index.ts`    | `packages/primevue/src/deferredcontent/package.json`   | `reimplemented-with-reference` | REFERENCE |
|  22 | `packages/vue/src/fieldset/BaseFieldset.ts`     | `packages/primevue/src/fieldset/BaseFieldset.vue`      | `adapted`                      | COPY      |
|  23 | `packages/vue/src/fieldset/Fieldset.vue`        | `packages/primevue/src/fieldset/Fieldset.vue`          | `adapted`                      | COPY      |
|  24 | `packages/vue/src/fieldset/index.ts`            | `packages/primevue/src/fieldset/package.json`          | `reimplemented-with-reference` | REFERENCE |
|  25 | `packages/vue/src/inplace/BaseInplace.ts`       | `packages/primevue/src/inplace/BaseInplace.vue`        | `adapted`                      | COPY      |
|  26 | `packages/vue/src/inplace/BaseInplace.ts`       | `packages/primeng/src/inplace/inplace.ts`              | `reimplemented-with-reference` | REFERENCE |
|  27 | `packages/vue/src/inplace/Inplace.vue`          | `packages/primevue/src/inplace/Inplace.vue`            | `adapted`                      | COPY      |
|  28 | `packages/vue/src/inplace/Inplace.vue`          | `packages/primeng/src/inplace/inplace.ts`              | `reimplemented-with-reference` | REFERENCE |
|  29 | `packages/vue/src/inplace/index.ts`             | `packages/primevue/src/inplace/package.json`           | `reimplemented-with-reference` | REFERENCE |
|  30 | `packages/vue/src/panel/BasePanel.ts`           | `packages/primevue/src/panel/BasePanel.vue`            | `adapted`                      | COPY      |
|  31 | `packages/vue/src/panel/BasePanel.ts`           | `packages/primeng/src/panel/panel.ts`                  | `reimplemented-with-reference` | REFERENCE |
|  32 | `packages/vue/src/panel/Panel.vue`              | `packages/primevue/src/panel/Panel.vue`                | `adapted`                      | COPY      |
|  33 | `packages/vue/src/panel/Panel.vue`              | `packages/primeng/src/panel/panel.ts`                  | `reimplemented-with-reference` | REFERENCE |
|  34 | `packages/vue/src/panel/index.ts`               | `packages/primevue/src/panel/package.json`             | `reimplemented-with-reference` | REFERENCE |
|  35 | `packages/vue/src/panel/Panel.vue`              | `packages/primevue/src/panel/BasePanel.vue`            | `reimplemented-with-reference` | REFERENCE |

Total: **35** rows (`ng` 6, `react` 14, `vue` 15; 16 `COPY`/`adapted`, 19 `REFERENCE`/`reimplemented-with-reference`) covering **25** distinct destinations (`ng` 6, `react` 9, `vue` 10). Zero holds.

## Independent review (Gate 1)

A separate read-only reviewer checked the 25 destinations, their git histories, the governing `28ecdb8a` spec/plan lines and ADR-112, the verified vendor archives, the proposed manifest rows, and the ADR-064 theme screening across all 56 PrimeReact 10.9.9 `theme.css` files and all 4 `@primeuix/themes@2.0.3` families before any manifest edits. Verdict: **PASS WITH CORRECTIONS** (zero holds, zero owner decisions, and no ADR-065 exception needed). All findings were resolved above prior to Gate 2:

1. Added cross-framework `REFERENCE` (`reimplemented-with-reference`) rows to `packages/primeng/src/panel/panel.ts` on `react/panel/panel.tsx` (`showHeader`, `UButton` attributes `severity="secondary" text rounded`, `headerActions`, `contentContainer`) and `vue/panel/BasePanel.ts` (`showHeader`), and expanded the `vue/panel/Panel.vue` `REFERENCE` row to include `showHeader`.
2. Added cross-framework `REFERENCE` (`reimplemented-with-reference`) rows to `packages/primeng/src/inplace/inplace.ts` on `react/inplace/inplace.tsx` (`preventClick`, `data-p-disabled`), `vue/inplace/BaseInplace.ts` (`preventClick`), and `vue/inplace/Inplace.vue` (`preventClick` click-activation guard).
3. Corrected the PrimeNG `panel.ts` line numbers for `onBeforeToggle.emit` (line 316) and `onAfterToggle.emit` (line 361 in `onToggleDone`) in both `ng/panel/panel.ts` and `vue/panel/Panel.vue`.
4. Clarified the `react/panel/panel.tsx` `collapsed` ternary nuance relative to PrimeReact `Panel.js:20`, noted PrimeVue's symmetric `FieldsetStyle.js`/`PanelStyle.js` class-key sets, and recorded the exact descendant selectors and 7-theme `.p-panel .p-panel-{header,content,footer}` border nuance in the theme-screening section.

## Gate 2 result

The 35 rows above were appended (`ng` 6, `react` 14, `vue` 15; 16 `COPY`/`adapted`, 19 `REFERENCE`/`reimplemented-with-reference`) for 6, 9, and 10 destinations. Existing entries in `ng.json` (265), `react.json` (220), and `vue.json` (334) remain byte-identical prefixes; new totals are 271, 234, and 349. Exactly the 25 B04 paths were removed from `known-missing.json`: **350 → 325** (`ng` 88 → 82, `react` 125 → 116, `vue` 137 → 127). Zero held paths.

## Gate 3 — Local verification

Under Node 24.15.0, before commit:

- Strict `pnpm run provenance:validate` exited 1 as expected, with exactly 325 missing-entry failures. Full set diff: `before=350`, `after=325`, `removed=25`, `added=0`; exact match with `known-missing.json` (`after-not-known=0`, `known-not-after=0`).
- Advisory ratchet `pnpm run provenance:validate -- --base-ref origin/docs/349-provenance-backfill --known-missing docs/architecture/provenance/known-missing.json` exited 0 with 325 remaining and `new=0`.
- Manifest prefixes are byte-identical to `HEAD` (`9d8a3fa0`); pure insertions only (`+36`, `+84`, `+90` lines) and 25 deletions in `known-missing.json`. Appended distinct destinations (25) equal the removed ratchet paths (25), every appended row uses the four-field schema and cites this evidence record, and the appended rows match the table above one to one.
- Production/excluded snapshot across all 12 watched packages (via `classifyPackage` in `scripts/provenance/production-scope.mjs`): SHA-256 `e9635ab061f64e1baf3507203c1ae6e5301524c0791f0340019d3a6f388fca29`, unchanged from the baseline; zero source files touched.
- `pnpm exec prettier --check` on all 5 batch files and `git diff --check` passed.
- `pnpm install --frozen-lockfile`, `pnpm run build`, and `pnpm run test:scripts` exited 0 (415 passed, 0 failed, 0 cancelled, 0 skipped, 0 todo).

These are local checks. They do not establish CI results, PR approval, merge, or GAP-094 completion.
