# GAP-094 backfill batch B05 evidence (#364)

- **Ticket:** [#364](https://github.com/majedsiefalnasr/ultimate-packages/issues/364) (child of [#349](https://github.com/majedsiefalnasr/ultimate-packages/issues/349), parent [#167](https://github.com/majedsiefalnasr/ultimate-packages/issues/167))
- **Branch / base:** `docs/364-provenance-b05` cut from `docs/349-provenance-backfill` at `d910bbd29274906d2b5ea6f79648c7a2ee5e7ae0` (matching `origin/docs/349-provenance-backfill` after B04 PR #363 merge)
- **Plan:** [2027-01-02-gap-094-backfill-plan.md](./2027-01-02-gap-094-backfill-plan.md)
- **Governing ADRs:** ADR-062, ADR-064 (including theme-screening clarification), ADR-065, ADR-072, ADR-112
- **Prior batch precedent:** [b01](./2027-01-02-gap-094-backfill-b01-evidence.md), [b02](./2027-01-02-gap-094-backfill-b02-evidence.md), [b03](./2027-01-02-gap-094-backfill-b03-evidence.md), [b04](./2027-01-02-gap-094-backfill-b04-evidence.md)

## Outcome

24 candidate paths. **22 covered** by 38 proposed rows. **2 held** for an owner decision on the ADR-065 source boundary (Blueprint §37), with no manifest rows:

- `packages/react/src/input-chips/input-chips-style.ts`
- `packages/react/src/input-number/input-number-style.ts`

## Baseline and scope reconciliation (Gate 1)

Baseline before any edit:

- `node scripts/provenance/validate-provenance.mjs --base-ref origin/docs/349-provenance-backfill --known-missing docs/architecture/provenance/known-missing.json` exited 0 with **325** remaining (`ng` 82, `react` 116, `vue` 127; other 9 watched packages 0) and `new=0`.
- Strict `node scripts/provenance/validate-provenance.mjs` exited 1 with exactly 325 missing-entry failures.
- Production/excluded counts: `ng` 289/198, `react` 288/193, `vue` 406/205; `ng-core` 42/19, `react-core` 41/21, `vue-core` 37/25, `themes` 90/0, `uix-data` 7/0, `uix-motion` 4/0, `uix-styled` 28/0, `uix-styles` 46/0, `uix-utils` 148/0.
- Baseline production/excluded snapshot SHA-256 (all 12 watched packages via `classifyPackage` in `scripts/provenance/production-scope.mjs`): `6851d993af07b81c879177337a26a29573f02a76a4e7373fb5fc1d6ea9b4b7fa`.
- Live B05 candidates (directories `button-group`, `input-chips`, `input-number`) match the approved partition: **24** paths (`ng` 3, `react` 9, `vue` 12).
- `ng` `input-number` already has four manifest entries at base; they are outside B05 and untouched. `ng` has no `input-chips` component.

## Pinned vendor archives verified

All 8 archives match `docs/architecture/checksums.json` by SHA-256: `primeng@21.1.9` (`1e8c92cd…`), `primevue@4.5.5` (`f34c320e…`), `primereact@10.9.9` (`9598e1e3…`), `@primeuix/utils@0.7.2` (`ed1e149a…`), `@primeuix/styled@0.7.4` (`d2c73f64…`), `@primeuix/styles@2.0.3` (`e4f6ef61…`), `@primeuix/themes@2.0.3` (`e8989698…`), `@primeuix/motion@0.0.10` (`24f98f14…`).

## Governing historical records

- Design spec `28ecdb8a:docs/superpowers/specs/2026-09-17-phase-c-batch-1-migration-design.md`: §3.1 lists InputNumber and InputChips (line 66: "InputChips — React, Vue only (Angular Unverified, excluded for Angular)"; line 73: InputNumber already built in Angular, so this spec covers React and Vue); §3.4 lists ButtonGroup for all three frameworks (line 99).
- Implementation plan `28ecdb8a:docs/superpowers/plans/2026-09-17-phase-c-batch-1-migration-implementation.md`: upstream directory rows for InputNumber (line 133: `inputnumber/`), InputChips (line 152: React `chips/`, Vue `inputchips/`), ButtonGroup (line 210: `buttongroup/` in all three).

## Per-file lineage and source comparison

Shorthands: NG = `primeng@21.1.9` `packages/primeng/src/`; R = `primereact@10.9.9` `components/lib/`; V = `primevue@4.5.5` `packages/primevue/src/`; S = `@primeuix/styles@2.0.3`.

### ButtonGroup (10 destinations)

All added in `cbb4bf2d` (2026-09-19, Phase C Batch 1). `packages/vue/src/button-group/BaseButtonGroup.ts` was also changed by `f146ea8c` (GAP-082).

| Destination                                             | Comparison                                                                                                                                                                           |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `packages/ng/src/button-group/button-group-style.ts`    | S `buttongroup` focus rule and inline-flex verbatim; NG `buttongroup/style/buttongroupstyle.ts` imports S and adds `border-right: 0 none` on non-last children, retained here. COPY. |
| `packages/ng/src/button-group/button-group.ts`          | NG `buttongroup/buttongroup.ts`: same `span role="group"` with `ng-content`, standalone, OnPush, `ViewEncapsulation.None`. COPY.                                                     |
| `packages/ng/src/button-group/index.ts`                 | Named export versus NG `buttongroup/public_api.ts` `export *`. REFERENCE.                                                                                                            |
| `packages/react/src/button-group/button-group-style.ts` | R `buttongroup/ButtonGroupBase.js` has classes only, no CSS; CSS matches S `buttongroup`; `border-right` matches the NG rule. COPY from all three (uncertainty resolves to COPY).    |
| `packages/react/src/button-group/button-group.tsx`      | R `buttongroup/ButtonGroup.js`: `forwardRef`, `span role="group"`, `cx('root')` (the upstream `displayName` assignment is not retained). COPY.                                       |
| `packages/react/src/button-group/index.ts`              | R `buttongroup/package.json` (B01–B04 React barrel convention). REFERENCE.                                                                                                           |
| `packages/vue/src/button-group/BaseButtonGroup.ts`      | V `buttongroup/BaseButtonGroup.vue`: extends BaseComponent with style. COPY.                                                                                                         |
| `packages/vue/src/button-group/ButtonGroup.vue`         | V `buttongroup/ButtonGroup.vue`: same template and `inheritAttrs: false`. COPY.                                                                                                      |
| `packages/vue/src/button-group/button-group-style.ts`   | V `buttongroup/style/ButtonGroupStyle.js` (imports S style), S `buttongroup`, and the NG `border-right` rule. COPY.                                                                  |
| `packages/vue/src/button-group/index.ts`                | V `buttongroup/package.json`. REFERENCE.                                                                                                                                             |

S `buttongroup` and the NG rule declare `border-radius: 0` on middle buttons only; Ultimate applies it to every button and restores the outer corners with fixed 6px radii. This local adaptation matches no corresponding theme selector and carries no separate row.

### InputChips (7 destinations)

React files added in `26c70492` (2026-09-18); `index.ts` and the style also changed by `ecdbf793`. Vue files added in `26c70492`; `BaseInputChips.ts` also `f146ea8c`, `145ca818`, `000c8942`, `ecdbf793`; `InputChips.vue` also `ecdbf793`.

| Destination                                           | Comparison                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/react/src/input-chips/input-chips.tsx`      | R `chips/Chips.js`: same `focused`/`focusedIndex` state, `ul role="listbox" aria-orientation="horizontal"`, `li role="option"`, ArrowLeft/ArrowRight/Backspace handling, paste filter `(allowDuplicate \|\| !value.includes(part)) && part.trim().length`, `addOnBlur`, maxed-out input disable. COPY. V `inputchips/InputChips.vue`: keydown `separator && event.key === separator` (R tests `endsWith` on change) and `aria-invalid={invalid \|\| undefined}`. The input handler that stores the value and resets the focused index, and focusing the input after removal, also follow V. COPY (ambiguity). Default values match R `chips/ChipsBase.js`; event interface members match R `chips/chips.d.ts`. COPY. |
| `packages/react/src/input-chips/input-chips-style.ts` | R `chips/ChipsBase.js` selector structure and container/token declarations renamed `.p-chips*` → `.u-input-chips*`, plus hardcoded visual values absent from R. **Held**, see theme screening.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `packages/react/src/input-chips/index.ts`             | R `chips/package.json`. REFERENCE.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `packages/vue/src/input-chips/BaseInputChips.ts`      | V `inputchips/BaseInputChips.vue`: prop subset with the same types and defaults (`allowDuplicate` true). COPY.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `packages/vue/src/input-chips/InputChips.vue`         | V `inputchips/InputChips.vue`: near-verbatim `onKeyDown`, `onPaste`, container key handlers, `updateModel`, `removeItem`, `maxedOut`. The paste filter's `&& val.trim().length` and `splice(index, 1)[0]` on removal come from R `chips/Chips.js`, not V. COPY from both.                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `packages/vue/src/input-chips/input-chips-style.ts`   | S `inputchips` rules and tokens renamed verbatim (header says so); class resolver keys and predicates from V `inputchips/style/InputChipsStyle.js`. COPY from both.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `packages/vue/src/input-chips/index.ts`               | V `inputchips/package.json`. REFERENCE.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

### InputNumber (7 destinations)

Added in `28b73d51` (2026-09-17). `input-number.tsx` also `ecdbf793`; `BaseInputNumber.ts` also `f146ea8c`, `ec3112f3`, `000c8942`; `InputNumber.vue` also `ecdbf793`.

| Destination                                             | Comparison                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/react/src/input-number/input-number.tsx`      | R `inputnumber/InputNumber.js` (header declares the adaptation): `Intl.NumberFormat` options, prefix/suffix concatenation, ArrowUp/Down spin, `role="spinbutton"`, ARIA values, stacked button group with `tabIndex={-1}` on both buttons. COPY. Default values match R `inputnumber/InputNumberBase.js`; the change event members match R `inputnumber/inputnumber.d.ts`. COPY. The `fluid` prop is not declared by the PrimeReact component; NG InputNumber exposes it, inherited from `baseinput/baseinput.ts` and bound in `inputnumber/inputnumber.ts`. REFERENCE. |
| `packages/react/src/input-number/input-number-style.ts` | Class names match R `inputnumber/InputNumberBase.js` (`buttons-stacked`, `button-group`, `button-up`/`-down`); input declarations follow the S `inputtext` shape with some hardcoded fallbacks absent from admissible sources, notably the invalid border `#e24c4c`. **Held**, see theme screening.                                                                                                                                                                                                                                                                     |
| `packages/react/src/input-number/index.ts`              | R `inputnumber/package.json`. REFERENCE.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `packages/vue/src/input-number/BaseInputNumber.ts`      | V `inputnumber/BaseInputNumber.vue`: prop subset with the same types and defaults. It also declares `disabled`, `invalid` and `name`, which come from V core `baseeditableholder/BaseEditableHolder.vue`; `invalid` and `name` default to `false` and `null` instead of `undefined`. COPY from both.                                                                                                                                                                                                                                                                    |
| `packages/vue/src/input-number/InputNumber.vue`         | V `inputnumber/InputNumber.vue`: same span and spinbutton input, ARIA values, handlers, formatter and stepping; heavy cuts (no buttons, no caret logic). COPY.                                                                                                                                                                                                                                                                                                                                                                                                          |
| `packages/vue/src/input-number/input-number-style.ts`   | Wrapper and fluid rules from S `inputnumber`; input declarations (`dt('inputtext.*')`, transition, shadow, invalid, disabled) match S `inputtext`. COPY from both. V `inputnumber/style/InputNumberStyle.js`: retained array/object class resolver form and fluid predicate, with a renamed input key and relocated `p-invalid`. COPY (ambiguity).                                                                                                                                                                                                                      |
| `packages/vue/src/input-number/index.ts`                | V `inputnumber/package.json`. REFERENCE.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

Archive search for an original source found `buttongroup` in NG, V, R and S; `chips` in R, `inputchips` (and the deprecated `chips` shim) in V, `inputchips` in S; `inputnumber` in NG, V, R and S. No destination is classed `ORIGINAL`.

## Source-boundary and theme screening (ADR-064)

Style declarations were compared at `selector { property: value }` level, with `var()` resolved, against all 56 PrimeReact 10.9.9 `public/themes/*/theme.css` files. `#ced4da` appears in no file of R `components/lib`, S, the extracted NG and V component sources, or `@primeuix/themes@2.0.3`.

- **`button-group-style.ts` (`ng`, `react`, `vue`):** the 6px corner radii, `border-radius: 0`, `border-right: 0 none` and focus stacking match **0/56** themes on corresponding `.p-buttonset`, `.p-button-group` and `.p-buttongroup` selectors. **Negative.**
- **`vue` `input-chips-style.ts` and `input-number-style.ts`:** values are `dt()` tokens from S or generic layout values. **Negative.**
- **`react` `input-chips-style.ts`:** **Screening observations only.** Three retained declarations on corresponding selectors occur together only in the `saga` family (`saga-{blue,green,orange,purple}`):
  - `.p-chips .p-chips-multiple-container { padding: 0.25rem 0.5rem }`
  - `.p-inputtext { border: 1px solid #ced4da }`
  - `.p-inputtext { background: #ffffff }`

  PrimeReact puts `p-inputtext` on the chips container, so those selectors correspond to `.u-input-chips-container`. `saga-blue` also matches a fourth, the focus `border-color: #2196f3`. The invalid colour `#e24c4c` with radius and background co-occurs only in `lara`; that observation uses the same `.p-inputtext` correspondence.

- **`react` `input-number-style.ts`:** **Screening observations only.** Declarations on `.p-inputtext`, which PrimeReact puts on the InputNumber input:
  - `color: #495057` + `padding: 0.5rem 0.75rem` + `border: 1px solid #ced4da` occur together only in `bootstrap4-light-{blue,purple}`.
  - `color: #495057` + `border: 1px solid #ced4da` + focus `border-color: #2196f3` occur together only in `saga-blue`.

  `color` + `background` + `border` alone spans two families (`bootstrap4`, `saga`).

Not every value in the combinations above is theme-only: `@primeuix/themes` Aura also publishes `0.5rem`/`0.75rem` form-field padding and a white surface, and Material publishes `#2196F3`. These intersections do not establish three theme-only declarations and are not grounds for either hold.

**Positive for both React styles: isolated distinctive value (clarification §3).** The invalid border colour `#e24c4c` is absent from the admissible sources in all eight pinned archives and is not a published palette step. It occurs in all eight `lara-light-{amber,blue,cyan,green,indigo,pink,purple,teal}` themes on the corresponding selectors:

- `input-chips-style.ts:28`: `.u-input-chips-invalid .u-input-chips-container` sets it directly; upstream `.p-chips.p-invalid.p-component > .p-inputtext` sets the same border colour.
- `input-number-style.ts:26`: `.u-inputnumber-invalid .u-inputnumber-input` uses it as the `--u-inputtext-invalid-border-color` fallback; upstream `.p-inputnumber.p-invalid.p-component > .p-inputtext` sets the same border colour.

The only other matching theme, `tailwind-light`, uses it only for `.p-error` text. The Vue tokenized styles retain no such value.

Both held files stay in `known-missing.json`. No new use of the ADR-065 exception is made. The match warrants review, not attribution. The owner must decide whether to pursue separate source remediation, supply admissible evidence or consider a new, narrowly scoped source-boundary decision. Until resolved, neither file receives a row.

## Proposed manifest rows (Gate 2)

|   # | Destination                                             | `originalPath`                                                | `modificationStatus`           | Class     |
| --: | ------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------ | --------- |
|   1 | `packages/ng/src/button-group/button-group-style.ts`    | `packages/primeng/src/buttongroup/style/buttongroupstyle.ts`  | `adapted`                      | COPY      |
|   2 | `packages/ng/src/button-group/button-group-style.ts`    | `@primeuix/styles@2.0.3 buttongroup`                          | `adapted`                      | COPY      |
|   3 | `packages/ng/src/button-group/button-group.ts`          | `packages/primeng/src/buttongroup/buttongroup.ts`             | `adapted`                      | COPY      |
|   4 | `packages/ng/src/button-group/index.ts`                 | `packages/primeng/src/buttongroup/public_api.ts`              | `reimplemented-with-reference` | REFERENCE |
|   5 | `packages/react/src/button-group/button-group-style.ts` | `components/lib/buttongroup/ButtonGroupBase.js`               | `adapted`                      | COPY      |
|   6 | `packages/react/src/button-group/button-group-style.ts` | `@primeuix/styles@2.0.3 buttongroup`                          | `adapted`                      | COPY      |
|   7 | `packages/react/src/button-group/button-group-style.ts` | `packages/primeng/src/buttongroup/style/buttongroupstyle.ts`  | `adapted`                      | COPY      |
|   8 | `packages/react/src/button-group/button-group.tsx`      | `components/lib/buttongroup/ButtonGroup.js`                   | `adapted`                      | COPY      |
|   9 | `packages/react/src/button-group/index.ts`              | `components/lib/buttongroup/package.json`                     | `reimplemented-with-reference` | REFERENCE |
|  10 | `packages/react/src/input-chips/input-chips.tsx`        | `components/lib/chips/Chips.js`                               | `adapted`                      | COPY      |
|  11 | `packages/react/src/input-chips/input-chips.tsx`        | `packages/primevue/src/inputchips/InputChips.vue`             | `adapted`                      | COPY      |
|  12 | `packages/react/src/input-chips/index.ts`               | `components/lib/chips/package.json`                           | `reimplemented-with-reference` | REFERENCE |
|  13 | `packages/react/src/input-chips/input-chips.tsx`        | `components/lib/chips/ChipsBase.js`                           | `adapted`                      | COPY      |
|  14 | `packages/react/src/input-chips/input-chips.tsx`        | `components/lib/chips/chips.d.ts`                             | `adapted`                      | COPY      |
|  15 | `packages/react/src/input-number/input-number.tsx`      | `components/lib/inputnumber/InputNumber.js`                   | `adapted`                      | COPY      |
|  16 | `packages/react/src/input-number/input-number.tsx`      | `packages/primeng/src/inputnumber/inputnumber.ts`             | `reimplemented-with-reference` | REFERENCE |
|  17 | `packages/react/src/input-number/index.ts`              | `components/lib/inputnumber/package.json`                     | `reimplemented-with-reference` | REFERENCE |
|  18 | `packages/react/src/input-number/input-number.tsx`      | `components/lib/inputnumber/InputNumberBase.js`               | `adapted`                      | COPY      |
|  19 | `packages/react/src/input-number/input-number.tsx`      | `components/lib/inputnumber/inputnumber.d.ts`                 | `adapted`                      | COPY      |
|  20 | `packages/vue/src/button-group/BaseButtonGroup.ts`      | `packages/primevue/src/buttongroup/BaseButtonGroup.vue`       | `adapted`                      | COPY      |
|  21 | `packages/vue/src/button-group/ButtonGroup.vue`         | `packages/primevue/src/buttongroup/ButtonGroup.vue`           | `adapted`                      | COPY      |
|  22 | `packages/vue/src/button-group/button-group-style.ts`   | `packages/primevue/src/buttongroup/style/ButtonGroupStyle.js` | `adapted`                      | COPY      |
|  23 | `packages/vue/src/button-group/button-group-style.ts`   | `@primeuix/styles@2.0.3 buttongroup`                          | `adapted`                      | COPY      |
|  24 | `packages/vue/src/button-group/button-group-style.ts`   | `packages/primeng/src/buttongroup/style/buttongroupstyle.ts`  | `adapted`                      | COPY      |
|  25 | `packages/vue/src/button-group/index.ts`                | `packages/primevue/src/buttongroup/package.json`              | `reimplemented-with-reference` | REFERENCE |
|  26 | `packages/vue/src/input-chips/BaseInputChips.ts`        | `packages/primevue/src/inputchips/BaseInputChips.vue`         | `adapted`                      | COPY      |
|  27 | `packages/vue/src/input-chips/InputChips.vue`           | `packages/primevue/src/inputchips/InputChips.vue`             | `adapted`                      | COPY      |
|  28 | `packages/vue/src/input-chips/InputChips.vue`           | `components/lib/chips/Chips.js`                               | `adapted`                      | COPY      |
|  29 | `packages/vue/src/input-chips/input-chips-style.ts`     | `@primeuix/styles@2.0.3 inputchips`                           | `adapted`                      | COPY      |
|  30 | `packages/vue/src/input-chips/input-chips-style.ts`     | `packages/primevue/src/inputchips/style/InputChipsStyle.js`   | `adapted`                      | COPY      |
|  31 | `packages/vue/src/input-chips/index.ts`                 | `packages/primevue/src/inputchips/package.json`               | `reimplemented-with-reference` | REFERENCE |
|  32 | `packages/vue/src/input-number/BaseInputNumber.ts`      | `packages/primevue/src/inputnumber/BaseInputNumber.vue`       | `adapted`                      | COPY      |
|  33 | `packages/vue/src/input-number/BaseInputNumber.ts`      | `packages/core/src/baseeditableholder/BaseEditableHolder.vue` | `adapted`                      | COPY      |
|  34 | `packages/vue/src/input-number/InputNumber.vue`         | `packages/primevue/src/inputnumber/InputNumber.vue`           | `adapted`                      | COPY      |
|  35 | `packages/vue/src/input-number/input-number-style.ts`   | `@primeuix/styles@2.0.3 inputnumber`                          | `adapted`                      | COPY      |
|  36 | `packages/vue/src/input-number/input-number-style.ts`   | `@primeuix/styles@2.0.3 inputtext`                            | `adapted`                      | COPY      |
|  37 | `packages/vue/src/input-number/input-number-style.ts`   | `packages/primevue/src/inputnumber/style/InputNumberStyle.js` | `adapted`                      | COPY      |
|  38 | `packages/vue/src/input-number/index.ts`                | `packages/primevue/src/inputnumber/package.json`              | `reimplemented-with-reference` | REFERENCE |

Total: **38** rows (`ng` 4, `react` 15, `vue` 19; 30 `COPY`/`adapted`, 8 `REFERENCE`/`reimplemented-with-reference`) covering **22** distinct destinations (`ng` 3, `react` 7, `vue` 12). Two held paths.

## Independent review (Gate 1)

A separate read-only reviewer checked all 24 destinations, lineage and historical references, the pinned archives, the initial 32 proposed rows and the 56-theme screen. Before any manifest edits, the reviewer also checked each of the six added rows (React defaults and event types for both inputs, the React contribution to Vue InputChips, and the inherited Vue BaseEditableHolder props) and the two changes from REFERENCE to COPY (Vue input handling in React InputChips and the Vue InputNumber class resolver).

The review confirmed the revised rows and both holds. Corrections above distinguish the ButtonGroup radius adaptation and omitted displayName, inherited fluid input, button tab indices, changed prop defaults and the isolated invalid-border match from the non-conclusive theme intersections.

## Independent review (Gate 3)

A second separate read-only reviewer audited the diff against `origin/docs/349-provenance-backfill` (`d910bbd29274906d2b5ea6f79648c7a2ee5e7ae0`), the manifest JSONs, `known-missing.json`, the evidence record, and spot-checked the upstream sources and theme-screening claims. Verdict: **clean except three minor barrel-export wording omissions**, all resolved before commit:

1. `packages/react/src/button-group/index.ts`: added exported type `UButtonGroupProps`.
2. `packages/react/src/input-chips/index.ts`: added exported types `UInputChipsProps`, `UInputChipsAddEvent`, `UInputChipsRemoveEvent`.
3. `packages/vue/src/input-chips/index.ts`: added `and its base` (covering `createBaseInputChips`).

## Gate 2 result

The 38 rows above were appended (`ng` 4, `react` 15, `vue` 19; 30 `COPY`/`adapted`, 8 `REFERENCE`/`reimplemented-with-reference`) for 3, 7, and 12 destinations. Existing entries in `ng.json` (271), `react.json` (234), and `vue.json` (349) remain byte-identical prefixes; new totals are 275, 249, and 368. Exactly the 22 covered B05 paths were removed from `known-missing.json`: **325 → 303** (`ng` 82 → 79, `react` 116 → 109, `vue` 127 → 115). Two held paths remain listed: `packages/react/src/input-chips/input-chips-style.ts` and `packages/react/src/input-number/input-number-style.ts`.

## Gate 3 — Local verification

Under Node 24.15.0, before commit:

- Strict `pnpm run provenance:validate` exited 1 as expected, with exactly 303 missing-entry failures. Full set diff: `before=325`, `after=303`, `removed=22`, `added=0`; exact match with `known-missing.json` (`after-not-known=0`, `known-not-after=0`).
- Advisory ratchet `pnpm run provenance:validate -- --base-ref origin/docs/349-provenance-backfill --known-missing docs/architecture/provenance/known-missing.json` exited 0 with 303 remaining and `new=0` across all 12 watched packages.
- Manifest prefixes are byte-identical to `origin/docs/349-provenance-backfill` (`d910bbd29274906d2b5ea6f79648c7a2ee5e7ae0`); pure insertions only (`+24`, `+90`, `+114` lines) and 22 deletions in `known-missing.json`. Appended distinct destinations (22) equal the removed ratchet paths (22), every appended row uses the four-field schema and cites this evidence record, and the appended rows match the table above one to one.
- Production/excluded snapshot across all 12 watched packages (via `classifyPackage` in `scripts/provenance/production-scope.mjs`): SHA-256 `6851d993af07b81c879177337a26a29573f02a76a4e7373fb5fc1d6ea9b4b7fa`, unchanged from the baseline; zero source files touched.
- `pnpm exec prettier --check` on all 5 batch files and `git diff --check` passed.
- `pnpm install --frozen-lockfile`, `pnpm run build`, and `pnpm run test:scripts` exited 0 (415 passed, 0 failed, 0 cancelled, 0 skipped, 0 todo).

These are local checks. They do not establish CI results, PR approval, merge, or GAP-094 completion.
