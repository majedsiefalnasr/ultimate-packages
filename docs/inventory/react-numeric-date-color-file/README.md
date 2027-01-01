# React numeric, date, color and file inputs — issue #120

Implements live [#120](https://github.com/majedsiefalnasr/ultimate-packages/issues/120)
under [#98](https://github.com/majedsiefalnasr/ultimate-packages/issues/98).
Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`.
Start at the [generated index](index.md) and [validation](validation.md).
This is bounded coverage of four families, not platform closeout.

## Authorship and ownership

Edit `scripts/inventory/react-numeric-date-color-file.json`, not generated details. The
existing pilot pipeline is reused unchanged. Families: input-number, date-picker,
color-picker and file-upload. Each record owns its component, props and event types, local
style module and index barrel. Specs, stories and API `.mdx` pages (twelve files) are
explicit supporting-file exclusions; every other scoped file has an owner.

Root and secondary entries resolve to the same records; #106 family identities are
aliases (`package.ultimate.react.<family>`), never same-ticket pending entries. Pending
identities owned elsewhere: `react-core` base and styling (#149), theme presets (#151)
for file-upload only `react.progress-bar` (#141), because file-upload imports
`UProgressBar`, and for color-picker only `react-core` hooks, motion, overlay and zindex
(#149), `uix-motion` (#147) and `uix-utils` dom (#143). Links are recorded only where source supports them. The Aura registry
(`packages/themes/src/presets/aura/index.ts`) has keys `inputnumber`, `datepicker`,
`colorpicker` and `fileupload`; the componentNames `input-number`, `date-picker` and
`file-upload` differ from those keys, while color-picker uses `colorpicker`. Every family here has a component-metadata record, and each record links it. Only color-picker imports `@ultimate/uix-styles` (`./colorpicker`); the dependency is linked in its record.

Regenerate and validate from a checkout with dependencies, under Node 24.15.0:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/react-numeric-date-color-file.json --out docs/inventory/react-numeric-date-color-file
node --test scripts/inventory/*.test.mjs
pnpm exec eslint scripts/inventory/react-numeric-date-color-file.test.mjs
pnpm exec prettier --check scripts/inventory/react-numeric-date-color-file.json scripts/inventory/react-numeric-date-color-file.test.mjs docs/inventory/react-numeric-date-color-file
```

## Executed evidence

Executed locally at the source revision above, under Node 24.15.0:
`node --test scripts/inventory/react-numeric-date-color-file.test.mjs`, ESLint on that
test file and Prettier on the authored files.

## Product check: not run

The bounded product check

```sh
pnpm --filter @ultimate/react exec vitest run src/input-number/ src/date-picker/ src/color-picker/ src/file-upload/
```

was **not run**: this inventory update re-read source only. No product assertions, rendering or accessibility tests were executed, so nothing is
claimed about runtime behavior; every observation below was read from source (a few
arithmetic and parsing statements were also replayed in plain Node). Spec files present
are not pass evidence. CI enforcement is recorded as workflow configuration only
(`.github/workflows/ci.yml` root `pnpm run test`, and a separate `Inventory tests` step
for the scoped Node tests); no CI run was observed. No parity or
gap judgment is made.

## Source observations (recorded, not repaired)

Each item is recorded in the named record's surface and was checked against the usage
sites in all four components:

- Among the four, only input-number and color-picker are forwardRefs.
  date-picker and file-upload are plain function components.
  None of the four calls `createPortal` itself (color-picker portals through react-core's
  `Portal`) or uses `aria-controls`, `useId`, `useEffect`, `window.`
  or `aria-live`; only color-picker uses `useImperativeHandle` (its ref handle) and
  `focus(` (`autoFocus` and the handle's `focus`).
- Only color-picker registers document listeners (`mousemove` and `mouseup`, or `touchmove`,
  `touchend` and `touchcancel`, added on each press and removed when the drag ends or on
  unmount; and an outside-click listener through `useOverlayListener` while the panel is
  open).
  Among the two overlay components only date-picker has no outside-click or blur handler;
  color-picker closes on an outside click through `useOverlayListener`. Both stay open
  when `disabled` becomes true.
  input-number and file-upload are inline and have no overlay.
- input-number: every blur emits `onValueChange`; the focus text is `String(value)`, which
  a locale with `.` group and `,` decimal separators parses as a different number (12345 for
  1234.5 in de, pt-BR, nl, tr, es and it; en, fr, pl, ru and pt-PT are unaffected); percent mode does not scale; `Intl.NumberFormat` construction
  can throw during render; the key handler calls `preventDefault` for ArrowUp and ArrowDown
  without checking `disabled` or `readOnly`; while focused, a step or an external `value` change
  does not update the shown text, so the next blur emits the stale typed text.
- date-picker: fixed MM/DD/YYYY format, Sunday-first grid, `today` captured once per
  mount, `setViewYear` called inside the `setViewMonth` updater, years 0 to 99 mapped to
  the 1900s, no `focus()` call so DOM focus does not follow the roving cell, clear and icon
  controls are not keyboard operable, and month navigation can leave no tabbable cell.
- color-picker: 3-digit hex misparses (`#fff` gives 0, 15, 255), gray and black convert to
  `h = 300`, hex is emitted without `#` as in PrimeReact, color changes are pointer-only
  and the panel has no role or label, as in PrimeReact source (ADR-104); lifting any finger
  ends a touch drag, and `onShow` and `onHide` never fire with `inline`.
- file-upload: accept `*/*` rejects every file, `formatSize` yields `512.00 TB` for 0.5 and
  `NaN TB` for negatives, `onSelect` fires even when every file is rejected, Cancel does not
  abort an in-flight request, the Upload and Cancel buttons do not read `disabled`, there is
  no `onerror` or `onabort` handler, and messages have no role or `aria-live`.
- Only input-number's CSS reads custom properties (`var(--u-inputtext-*)`); date-picker,
  color-picker and file-upload style modules contain no `var(--` (color-picker imports the
  shared module, whose tokens are `dt()` placeholders). The class names
  `u-inputnumber-focus`, `u-inputnumber-button-up` and `u-inputnumber-button-down` have no
  CSS rule, and `FileUploadClassesParams.disabled` is never read by any class resolver.

## Review

The records were re-read against the component, style and barrel sources at the revision
above. Specs, stories and API `.mdx` pages were not re-reviewed. Cross-family claims
(forwardRef, absent patterns, document listeners, outside click and `var(--`) are asserted
by the scoped test. Byte-exact generation and preserved authorship are tested. Owner review
remains outstanding.
