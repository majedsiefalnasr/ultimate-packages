# Confirmation, dialog and toast services

ID: vuecore.service

Framework: vue; availability: public

## Authored interpretation

Vue plugins and injection keys that expose event-bus based confirmation, dialog and toast APIs.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports UConfirmationService, UConfirmationServiceKey, confirmationEventBus, ConfirmationOptions, ConfirmationServiceApi, UDialogService, UDialogServiceKey, dialogEventBus, DynamicDialogOptions, DynamicDialogRef, DialogServiceApi, UToastService, UToastServiceKey, toastEventBus, ToastMessageOptions and ToastServiceApi. Each plugin provides its API through app.provide; no renderer ships here, so consumer components must subscribe to the buses. Option types are open index signatures.

## Public exports

@ultimate/vue-core#UConfirmationService
@ultimate/vue-core#UConfirmationServiceKey
@ultimate/vue-core#confirmationEventBus
@ultimate/vue-core#ConfirmationOptions
@ultimate/vue-core#ConfirmationServiceApi
@ultimate/vue-core#UDialogService
@ultimate/vue-core#UDialogServiceKey
@ultimate/vue-core#dialogEventBus
@ultimate/vue-core#DynamicDialogOptions
@ultimate/vue-core#DynamicDialogRef
@ultimate/vue-core#DialogServiceApi
@ultimate/vue-core#UToastService
@ultimate/vue-core#UToastServiceKey
@ultimate/vue-core#toastEventBus
@ultimate/vue-core#ToastMessageOptions
@ultimate/vue-core#ToastServiceApi

## Owned source and evidence

packages/vue-core/src/service/index.ts
packages/vue-core/src/service/confirmation-service.ts
packages/vue-core/src/service/dialog-service.ts
packages/vue-core/src/service/toast-service.ts

```text
packages/vue-core/src/service/confirmation-service.ts: export const UConfirmationService: Plugin = {
packages/vue-core/src/service/dialog-service.ts: export const UDialogService: Plugin = {
packages/vue-core/src/service/toast-service.ts: export const UToastService: Plugin = {
```

## Relationships

package.ultimate.uix-utils.eventbus (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Confirmation, dialog and toast services is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "ci-enforced",
    "behavior": "The documentation-only CI path runs lint and format checks; build, typecheck and product tests are skipped for docs-only changes.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "behavior": "The Vue core package unit tests passed on the local host.",
    "command": "pnpm --filter @ultimate/vue-core exec vitest run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "26 test files passed; 163 tests passed.",
    "limitations": "Vitest/jsdom execution only; jsdom logged CSS stylesheet parse warnings. No browser or installed-package verification.",
    "run": "docs/inventory/vue-core/product-run.json"
  },
  {
    "state": "verified",
    "behavior": "Vue core package typecheck passed on the local host.",
    "command": "pnpm --filter @ultimate/vue-core typecheck",
    "output": "vue-tsc --noEmit; exit code 0.",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "limitations": "Package typecheck only.",
    "run": "docs/inventory/vue-core/typecheck-run.json"
  }
]
```
