# Vue UConfirmDialog

ID: vue.confirm-dialog

Framework: vue; availability: public

## Authored interpretation

Confirmation dialog that listens on the confirmation event bus and renders accept and reject buttons inside a UDialog.

## Framework surface

UConfirmDialog is an Options API component that renders a UDialog (imported from ../dialog/Dialog.vue) with role alertdialog; class is passed to UDialog whose template root is UPortal. Barrel exports: only UConfirmDialog; createBaseConfirmDialog is exported from BaseConfirmDialog.ts but is not re-exported, and confirmDialogStyleModule is not re-exported. componentName confirmdialog differs from the family directory confirm-dialog; Aura registry key confirmdialog. Prop and default: group = undefined. No emits are declared. The component subscribes to confirmationEventBus confirm and close events in mounted and unsubscribes both in beforeUnmount; a confirm event is accepted when options.key equal to the group prop (undefined matches undefined). header, modal and closeOnEscape come from the confirmation options (modal and closeOnEscape default to true). Labels default to "No" and "Yes" and each button is hidden when rejectVisible or acceptVisible is false. Dismissal through Escape or the close button hides without calling reject, and a mask click does not dismiss because dismissableMask is not forwarded and defaults to false; only the reject button calls the reject callback. dismissableMask, appendTo, blockScroll, closable and footer are not forwarded to the dialog. The icon element applies cx('icon') only when the confirmation has an icon. confirm-dialog-style.ts is an untyped style module; u-confirmdialog has no rule in its stylesheet. This family has no @ultimate/uix-styles entry and keeps its css locally. The base factory also contributes unstyled, dt, pt and ptOptions; the template binds no pass-through section. Source observation (not exercised in a browser): the class is passed to UDialog, whose root is UPortal, which applies no attributes, so the u-confirmdialog class does not reach the DOM. Metadata: CONFIRM_DIALOG_METADATA.

## Public exports

@ultimate/vue#UConfirmDialog
@ultimate/vue/confirm-dialog#UConfirmDialog

## Owned source and evidence

packages/vue/src/confirm-dialog/BaseConfirmDialog.ts
packages/vue/src/confirm-dialog/ConfirmDialog.vue
packages/vue/src/confirm-dialog/confirm-dialog-style.ts
packages/vue/src/confirm-dialog/index.ts

```text
packages/vue/src/confirm-dialog/index.ts: export { default as UConfirmDialog }
packages/vue/src/confirm-dialog/ConfirmDialog.vue: role="alertdialog"
packages/vue/src/confirm-dialog/ConfirmDialog.vue: options && options.key === this.group
packages/vue/src/index.ts: export * from "./confirm-dialog";
packages/vue/package.json: "./confirm-dialog": {
.github/workflows/ci.yml: run: pnpm run test
packages/vue/package.json: "test": "vitest run"
```

## Relationships

package.ultimate.vue.confirm-dialog → [vue.confirm-dialog](vue.confirm-dialog.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.service (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.vue.dialog → [vue.dialog](vue.dialog.md) (reconciled family alias)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, declared props and local style module exist in source with a colocated spec; source inspection is not a passing test."
  },
  {
    "state": "verified",
    "behavior": "The bounded Vue product specs for the overlay and notification families passed in one local run.",
    "run": "docs/inventory/vue-overlays-notifications/product-run.json",
    "command": "NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/dialog/ src/drawer/ src/popover/ src/confirm-dialog/ src/confirm-popup/ src/dynamic-dialog/ src/tooltip/ src/toast/ src/message/ src/inline-message/ src/block-ui/ --maxWorkers=1 --no-file-parallelism",
    "outcome": "passed",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "output": "Test Files  11 passed (11)\nTests  123 passed (123)",
    "limitations": "A single local run on Node 24.15.0 with the repository default Vitest config; existing workspace package dist outputs (newer than every non-spec source file) were used, not rebuilt for this run. CSS processing, visuals and browser layout are not verified; not a remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/vue test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. Scoped inventory Node tests run in the separate CI step 'Inventory tests' (node --test scripts/inventory/*.test.mjs, if !cancelled()), not through test:scripts.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
