# Angular UMessage

ID: angular.message

Framework: angular; availability: public

## Authored interpretation

Inline message banner: projected text with a severity, optional icon, optional close button and optional automatic hiding after a delay.

## Framework surface

Selector u-message; componentName message; extends UBaseComponent, implements OnInit and OnDestroy, and uses UBind as a host directive. Inputs: severity ('success','info','warn','error','secondary','contrast'; default 'info'), text, escape (default true; false renders text as HTML through innerHTML), closable (false), icon, closeIcon, life, closeAriaLabel (default 'Close'), plus the inherited pt, ptOptions, unstyled and dt. Output: onClose, emitting { originalEvent }. Templates (direct children): #container (context closeCallback; replaces the text region while the icon and close button stay outside), #icon and #closeicon. life is read once in ngOnInit; the timer hides the message without emitting onClose, and ngOnDestroy clears it. close(event) emits onClose and starts the leave; there is no way to show it again. The root div has role=alert, aria-live=polite, data-severity and data-p. It carries u-message-enter-active until leaving, then u-message-leave-active until animationend or a 200ms fallback; unstyled or animation-free rendering removes it at once. Style module message-style.ts imports @ultimate/uix-styles/message. Exports UMessage and UMessageContainerTemplateContext from the @ultimate/ng/message subpath and the root barrel. Aura registry key: message.

## Public exports

@ultimate/ng#UMessage
@ultimate/ng/message#UMessage
@ultimate/ng#UMessageContainerTemplateContext
@ultimate/ng/message#UMessageContainerTemplateContext

## Owned source and evidence

packages/ng/src/message/index.ts
packages/ng/src/message/message.ts
packages/ng/src/message/message-style.ts

```text
packages/ng/src/message/message.ts: export class UMessage extends UBaseComponent implements OnInit, OnDestroy
packages/ng/src/message/message.ts: this.autoCloseTimer = setTimeout(() => this.startLeave(), life);
packages/ng/src/message/message.ts: clearTimeout(this.autoCloseTimer);
packages/ng/src/message/message.ts: aria-live="polite"
packages/ng/src/message/message.ts: this.onClose.emit({ originalEvent: event });
packages/ng/src/message/message-style.ts: export const messageStyleModule
packages/ng/package.json: "./message": {
packages/ng/src/message/index.ts: export { UMessage }
packages/themes/src/presets/aura/index.ts:     message,
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
```

## Relationships

package.ultimate.ng.message → [angular.message](angular.message.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, shared-style module and behavioral spec exist; source inspection is not a passing test."
  },
  {
    "state": "not-run",
    "behavior": "Bounded Angular product suite for the message family was not executed for this inventory.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/message/*.spec.ts'",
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
