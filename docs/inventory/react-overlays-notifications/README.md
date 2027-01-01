# React overlays and notifications — issue #123

Implements live [#123](https://github.com/majedsiefalnasr/ultimate-packages/issues/123)
under [#98](https://github.com/majedsiefalnasr/ultimate-packages/issues/98).
Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`.
Start at the [generated index](index.md) and [validation](validation.md).
This is bounded coverage of nine families, not platform closeout.

**Current-source refresh (#327):** all nine records were re-read against the source at the
revision above, replacing the earlier pinned revision and the #261 Message overlay. No
browser verification is claimed.

## Authorship and ownership

Edit `scripts/inventory/react-overlays-notifications.json`, not generated details. The
existing pilot pipeline is reused unchanged. Families: dialog, drawer, popover,
confirm-dialog, confirm-popup, tooltip, toast, message and block-ui. Each record owns its
component, props, handle and option types, local style module and index barrel (27 owned
files). Specs, stories and the generated API pages are 27 supporting files recorded as
explicit exclusions; every other scoped file has an owner. The families contain no hook,
context, provider or service source: toast is driven by an imperative ref handle, block-ui
by its `blocked` prop or ref handle, popover by its ref handle, and the confirmation
components by the `confirmationEventBus` owned by `react-core`.

Root and secondary entries resolve to the same records; #106 family identities are
aliases (`package.ultimate.react.<family>`), never same-ticket pending entries.
confirm-dialog also composes dialog, a same-ticket record, so that relationship resolves
locally. Pending identities owned elsewhere: `react-core` base, styling, overlay, escape,
focus-trap, zindex, scroll-lock, motion, confirmation, icons and hooks (#149), only where a
family imports the matching helper; theme presets (#151); `react.button` (#108) for
confirm-dialog and confirm-popup; component-metadata records (#153) for every family; and
the packages that owned sources import directly: `@ultimate/uix-styles/tooltip` (#146),
`@ultimate/uix-styles/toast` (#276), `@ultimate/uix-styles/message` (#261),
`@ultimate/uix-utils/dom` (#143, tooltip) and `@ultimate/uix-motion` (#147, toast). Links
are recorded only where source supports them: `@ultimate/uix-styles` also has a dialog
entry, which the React dialog does not import, and has none for the other five families.

The Aura registry (`packages/themes/src/presets/aura/index.ts`) has an entry for each
family. The Aura registry keys blockui, confirmdialog and confirmpopup differ from the
componentNames `block-ui`, `confirm-dialog` and `confirm-popup`; the theme lookup still
resolves them because `presetKey` in `@ultimate/uix-styled` strips hyphens. The other six
match.

Regenerate and validate from a checkout with dependencies, under Node 24.15.0:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/react-overlays-notifications.json --out docs/inventory/react-overlays-notifications
node --test scripts/inventory/react-overlays-notifications.test.mjs
pnpm exec eslint scripts/inventory/react-overlays-notifications.test.mjs
pnpm exec prettier --check scripts/inventory/react-overlays-notifications.json scripts/inventory/react-overlays-notifications.test.mjs docs/inventory/react-overlays-notifications
```

## Executed evidence

Executed locally: the scoped inventory test, ESLint on that test and Prettier on the
scoped files. No CI run was observed. The current workflow has an Inventory tests step
running `node --test scripts/inventory/*.test.mjs`.

## Product check: not run

The bounded product check

```sh
pnpm --filter @ultimate/react exec vitest run src/dialog/ src/drawer/ src/popover/ src/confirm-dialog/ src/confirm-popup/ src/tooltip/ src/toast/ src/message/ src/block-ui/
```

was **not run**. No product assertions, rendering or accessibility tests were executed, so
nothing is claimed about runtime behavior from them; every observation below was read from
source. Spec files present are not pass evidence. CI enforcement is recorded as workflow
configuration only (`.github/workflows/ci.yml` root `pnpm run test`). No parity or gap
judgment is made.

## Source observations (recorded, not repaired)

Cross-family facts below are derived from the records in the JSON.

- forwardRef components: popover, toast, message, block-ui.
- rendered through Portal by default: dialog, drawer, popover, confirm-popup, tooltip.
  Toast uses Portal only when `appendTo` is not its `"self"` default.
- ZIndex entry never reverted when the element is removed: drawer, confirm-popup.
- unmount cleanup passes a detached ref to clearZIndex: dialog, drawer.
- metadata records exist for all nine families: dialog, drawer, popover, confirm-dialog, confirm-popup, tooltip, toast, message, block-ui.
- metadata records that disagree with this source: the dialog record says `onHide` also
  fires when the leave motion completes, which `dialog.tsx` does not do; the confirm-dialog
  record says the dialog has role `alertdialog`, while the composed `UDialog` has role
  `dialog`; the drawer record marks `visible` as not required.
- module-level mutable counters: toast, block-ui.
- popover sets no inline top, left or z-index because its panel ref is null when the
  effect runs; confirm-popup positions its panel only when a new confirmation replaces an
  open one.
- confirm-dialog and confirm-popup define an `icon` class in the style module but never
  call `cx("icon")`; confirm-popup also has no CSS rules for its icon or message classes.
- tooltip rebinds its target listeners after each render and places its panel with
  `alignTooltip`, which assigns inline left and top.

Per-family detail (props, defaults, callbacks, accessibility attributes, CSS rules) is in
the generated record pages.

## Local review

Standards review: AGENTS.md followed — English artifacts, scoped files only, verification
kinds kept distinct (implemented from source, not-run product check, ci-enforced as
configuration only). No product source was changed.

Spec review: #123 acceptance items — every scoped file is owned (27) or excluded with a
reason (27 supporting files); the nine families record purpose, public surface,
availability and relationships; foundation, theme and metadata links follow imports and
files that exist, with external targets pending under their owning tickets; implemented,
verified and CI-enforced claims are distinct and none is marked verified; Prime
references are not linked as dependencies.
