# Angular UToast

ID: angular.toast

Framework: angular; availability: public

## Authored interpretation

Notification stack fed by UToastService: messages whose key matches this instance are listed with severity, summary and detail and are removed on close or after their life.

## Framework surface

Selector u-toast; componentName toast; extends UBaseComponent with UBind as a host directive. Inputs: key, position ('top-right' by default, 'top-left', 'bottom-right', 'bottom-left', 'top-center', 'bottom-center', 'center'), life (3000), baseZIndex (0), autoZIndex (true), breakpoints, preventOpenDuplicates (false), preventDuplicates (false) and motionOptions, plus the inherited pt, ptOptions, unstyled and dt. No outputs. Messages come from UToastService: added messages are accepted when message.key equals this.key(), and a clear request with null or the same key removes all of them with the leave motion. preventOpenDuplicates compares summary, detail and severity with the displayed messages; preventDuplicates compares them with an archive of accepted messages that is never emptied. Each message has a module-level nextId, role=alert, aria-live=assertive and aria-atomic=true. A non-sticky message uses setTimeout with entry.life || life || 3000; a sticky one has no timer. mouseenter stops the timer and mouseleave restarts the full duration. Default content is summary and detail plus a close button labelled 'Close' unless message.closable is false; there are no severity icons. The #message template replaces the text region and keeps the close button; the #headless template replaces the message's whole content inside the same alert element. Both receive the message and closeFn. Enter and leave motion use createMotion from @ultimate/uix-motion (name u-toast-message, overridable through the motion pass-through section and then motionOptions); a message is dropped after leave() resolves. While messages are shown and autoZIndex is true the host registers ZIndex key modal at baseZIndex, or 1100 when baseZIndex is 0; it is cleared when the list empties, autoZIndex turns false or the component is destroyed. breakpoints writes a style element in document.head scoped by a uuid attribute on the host. Destroy unsubscribes, calls clearTimeout for each timer, cancels motions and removes the ZIndex entry and style element. Pass-through sections: host, root, message, messageContent, messageText, summary, detail, closeButton and motion. Style module: toast-style.ts takes its CSS from @ultimate/uix-styles/toast with local class slots. toastStyleModule and UToastMessageTemplateContext are declared with export in their files, but the family index re-exports UToast only. Entry points: @ultimate/ng/toast and the root barrel. Metadata: TOAST_METADATA exists in packages/component-metadata/src/records/toast.ts with this component as its source path (the record's own content was not audited here); toast.api.mdx is a generated page excluded from this record's files. Aura registry key: toast.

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
packages/component-metadata/src/records/toast.ts: export const TOAST_METADATA
packages/component-metadata/src/records/toast.ts: packages/ng/src/toast/toast.ts
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
packages/uix-styles/package.json: "./toast": {
packages/ng/src/toast/toast-style.ts: @ultimate/uix-styles/toast
```

## Relationships

package.ultimate.ng.toast → [angular.toast](angular.toast.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.ng-core.toast-service (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.uix-styles.toast (pending cross-batch)
package.ultimate.ng-core.bind (pending cross-batch)
package.ultimate.uix-motion.config (pending cross-batch)
package.ultimate.uix-utils.uuid (pending cross-batch)
package.ultimate.uix-utils.zindex (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, style module and behavioral spec exist; source inspection is not a passing test."
  },
  {
    "state": "not-run",
    "behavior": "Bounded Angular product suite for the toast family was not executed for this inventory.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/toast/*.spec.ts'",
    "outcome": "not-run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "limitations": "This inventory update was source inspection only; the Angular product suite was not run (no ng test, build or Storybook). Presence of spec files is not pass evidence."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured CI runs root pnpm run test in the non-docs Test step, recursively invoking @ultimate/ng test, and an Inventory tests step runs node --test scripts/inventory/*.test.mjs. This is workflow configuration evidence only, not a successful CI execution or branch-protection claim.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
