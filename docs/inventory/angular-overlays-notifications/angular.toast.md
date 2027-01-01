# Angular UToast

ID: angular.toast

Framework: angular; availability: public

## Authored interpretation

Notification stack fed by UToastService: messages whose key matches this instance are listed with severity, summary and detail and are removed on close or after their life.

## Framework surface

Selector u-toast; componentName toast; extends UBaseComponent with UBind as a host directive. Inputs: key, position (seven values; default 'top-right'), life (3000), baseZIndex (0), autoZIndex (true), breakpoints, preventOpenDuplicates, preventDuplicates and motionOptions. No outputs. Messages come from UToastService (add and clear, filtered by key). A non-sticky message uses entry.life || life || 3000; hover stops the timer and leaving restarts the full life. Enter and leave motion runs through @ultimate/uix-motion; clear plays the leave motion. With baseZIndex 0 the ZIndex layer starts at 1100. Templates: #message replaces the text and keeps the close button; #headless replaces the whole message. pt/ptOptions, unstyled and dt come from the Ultimate base. Style: shared @ultimate/uix-styles/toast CSS plus local class slots. Aura registry key: toast.

## Public exports

@ultimate/ng#UToast
@ultimate/ng/toast#UToast

## Owned source and evidence

packages/ng/src/toast/index.ts
packages/ng/src/toast/toast.ts
packages/ng/src/toast/toast-style.ts

```text
packages/ng/src/toast/toast.ts: export class UToast extends UBaseComponent
packages/ng/src/toast/toast.ts: let nextId = 0;
packages/ng/src/toast/toast.ts: const accepted = list.filter((m) => m.key === this.key());
packages/ng/src/toast/toast.ts: const duration = entry.life || this.life() || 3000;
packages/ng/src/toast/toast.ts: aria-live="assertive"
packages/ng/src/toast/toast.ts: if (state.timer !== undefined) clearTimeout(state.timer);
packages/ng/src/toast/toast-style.ts: export const toastStyleModule
packages/ng/package.json: "./toast": {
packages/ng/src/toast/index.ts: export { UToast }
packages/themes/src/presets/aura/index.ts:     toast,
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
```

## Relationships

package.ultimate.ng.toast → [angular.toast](angular.toast.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.ng-core.toast-service (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, local style module and behavioral spec exist; source inspection is not a passing test."
  },
  {
    "state": "not-run",
    "behavior": "Bounded Angular product suite for the toast family was not executed for this inventory.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/toast/*.spec.ts'",
    "outcome": "not-run",
    "revision": "02810e3a8a6ca5ccf75eb596a1ddccdb86257c9b",
    "limitations": "Not run by instruction to avoid heavy local load (no ng test, build or Storybook); node_modules is absent in the worktree. No product or host repair attempted; presence of spec files is not pass evidence."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/ng test. This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. Scoped inventory Node tests are not included in test:scripts (provenance-only glob).",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
