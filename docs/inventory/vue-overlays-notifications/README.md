# Vue overlays and notifications — issue #124

Implements live [#124](https://github.com/majedsiefalnasr/ultimate-packages/issues/124)
under [#98](https://github.com/majedsiefalnasr/ultimate-packages/issues/98).
Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`.
Start at the [generated index](index.md) and [validation](validation.md).
This is bounded coverage of eleven families, not platform closeout.

## Authorship and ownership

Edit `scripts/inventory/vue-overlays-notifications.json`, not generated details. The
existing pilot pipeline is reused unchanged. Families: dialog, drawer, popover,
confirm-dialog, confirm-popup, dynamic-dialog, tooltip, toast, message, inline-message and
block-ui. Each record owns its component or directive, base factory, local style module and
index barrel (43 owned files). Specs, stories and the generated API pages are 33
supporting files recorded as explicit exclusions; every other scoped file has an owner.
The families contain no composable (`useConfirm`, `useToast` and `useDialog` exist nowhere
in `packages/vue` or `packages/vue-core`), plugin install, provide or inject source: the
confirmation, dialog and toast services are Vue plugins and event buses owned by `vue-core`
(#150), and the family components talk to the event buses directly. Tooltip is a directive
without a component or base factory.

Root and secondary entries resolve to the same records; #106 family identities are aliases
(`package.ultimate.vue.<family>`), never same-ticket pending entries. confirm-dialog and
dynamic-dialog compose dialog, a same-ticket record, so that relationship resolves locally.
Pending identities owned elsewhere are linked only where a family imports the matching
helper: `vue-core` base, styling, overlay, escape, focus-trap, zindex, scroll-lock, motion,
icons, service and directive (#150); theme presets (#151); `vue.ripple` (#142) for dialog and
drawer; `uix-utils` root and dom (#143), escape and uuid (#144); `uix-styled` (#145) for
tooltip; `uix-styles` dialog and tooltip (#146), message (#261) and toast (#276); and
component-metadata records (#153). No family imports `uix-motion` or the Vue
button, so neither is linked. The Aura registry (`packages/themes/src/presets/aura/index.ts`)
has an entry for ten families; the registry keys blockui, confirmdialog, confirmpopup and
inlinemessage differ from the family directories block-ui, confirm-dialog, confirm-popup and
inline-message, and dynamic-dialog has no key. Every family has a metadata record.

Files outside the family roots that mention these families are shared or supporting and are
not owned here: the dialog and tooltip e2e specs with their snapshots, `packages/vue/test/exports.test.ts`
and the shared Aura style specs (`g3a`, `g3b`, `g3d`, `aura-token-wiring`).

Regenerate and validate from a checkout with dependencies, under Node 24.15.0:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/vue-overlays-notifications.json --out docs/inventory/vue-overlays-notifications
node --test scripts/inventory/*.test.mjs
pnpm exec eslint scripts/inventory/vue-overlays-notifications.test.mjs
pnpm exec prettier --check scripts/inventory/vue-overlays-notifications.json scripts/inventory/vue-overlays-notifications.test.mjs docs/inventory/vue-overlays-notifications
```

## Executed evidence

The scoped inventory tests (`node --test scripts/inventory/vue-overlays-notifications.test.mjs`),
ESLint on the test and Prettier on the authored files passed locally with Node 24.15.0.
No remote CI run was observed.

## Product check: passed

```sh
NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/dialog/ src/drawer/ src/popover/ src/confirm-dialog/ src/confirm-popup/ src/dynamic-dialog/ src/tooltip/ src/toast/ src/message/ src/inline-message/ src/block-ui/ --maxWorkers=1 --no-file-parallelism
```

Passed on Node 24.15.0 at the source revision: 11 files and 123 tests, with the repository default Vitest config and existing workspace package `dist` outputs (newer than every non-spec source file; no build was run). Visual CSS, browser layout and accessibility in a browser are not verified, and no remote CI run was observed. See [product-run.json](product-run.json). CI enforcement is workflow configuration only (`.github/workflows/ci.yml` root `pnpm run test`, and the separate "Inventory tests" step for the inventory Node tests). No parity or gap judgment is made.

## Source observations (recorded, not repaired)

Cross-family facts below are derived from the records in the JSON.

- rendered through UPortal: dialog, drawer, popover, confirm-popup, toast.
- ZIndex entry not reverted on hide: drawer, popover, confirm-popup.
- module-level counters: toast, block-ui.
- inheritAttrs false without a $attrs binding: inline-message.
- declared emits: dialog, drawer, popover, message, block-ui.
- no Aura registry key: dynamic-dialog.
- metadata records exist for dialog, drawer, popover, confirm-dialog, confirm-popup, dynamic-dialog, tooltip, toast, message, inline-message, block-ui only; the dialog record cites Dialog.vue lines
  118, 177, 199 and 208 where the source has 117, 189, 211 and 220, and lists no
  `after-hide` event although the source declares and emits it.
- drawer reaches `close()` on Escape through two paths and reads `modal` only in the
  mask-click condition; popover pushes a new ZIndex entry on every align call.
- confirm-dialog hides without calling reject on Escape or close-button dismissal and does not dismiss on a mask click;
  confirm-popup calls reject on Escape and does not on outside click or resize.
- from source, not exercised in a browser: an initially visible drawer gets no z-index entry with the default appendTo; the `u-confirmdialog` class does not reach the DOM; closing a dynamic dialog unmounts it without focus restore or `hide`/`after-hide`.
- block-ui uses the string `"modal"` as its z-index key and does not gate `clearZIndex`
  on `autoZIndex`.

Per-family detail (props, defaults, accessibility attributes, CSS rules) is in the
generated record pages.

## Local review

Standards review: AGENTS.md followed — English artifacts, scoped files only, worktree
created with `--no-track`, no push or merge, verification kinds kept distinct
(implemented from source, verified by the local product run, ci-enforced as configuration only).
The pilot, test layout and README structure match the accepted #121, #122 and #123
inventories; no source was repaired.

Spec review: #124 acceptance items — every scoped file is owned (43 owned files) or
excluded with a reason (33 supporting files); the eleven families record purpose, public
surface, availability and relationships; foundation, theme and metadata links follow
imports and files that exist, with external targets pending under their owning tickets;
implemented, verified and CI-enforced claims are distinct;
Prime references are not linked as dependencies.
