# Angular UMessage

ID: angular.message

Framework: angular; availability: public

## Authored interpretation

Inline message banner: projected text with a severity, optional icon, optional close button and optional automatic hiding after a delay.

## Framework surface

Selector u-message; componentName message; extends UBaseComponent, implements OnInit, OnDestroy and AfterViewChecked, and uses UBind as a host directive. Inputs: severity ('success','info','warn','error','secondary','contrast'; default 'info'), text, escape (true), closable (false), icon, closeIcon, life and closeAriaLabel (default 'Close'), plus the inherited pt, ptOptions, unstyled and dt. Output: onClose, emitting { originalEvent }. Templates (direct children): #container (context closeCallback; replaces the text region while the icon and close button stay outside), #icon and #closeicon. Without #container the text input is shown followed by projected content; escape false binds text through [innerHTML]. life is read once in ngOnInit and starts a setTimeout that hides the message and does not emit onClose. close(event) is ignored while hidden or leaving; it starts the leave and emits onClose at once. There is no way to show the message again. The root div has role=alert, aria-live=polite, data-severity and data-p. It carries u-message-enter-active until the u-animate-message-enter animation ends, and u-message-leave-active while leaving. The leave removes the element at once when unstyled or when the computed style has no u-animate-message-leave animation, else on animationend or after a 200ms fallback. ngOnDestroy clears the timers and the animation listener. Pass-through sections: host, root, contentWrapper, content, icon, text, closeButton and closeIcon. Style module: message-style.ts takes its CSS from @ultimate/uix-styles/message and declares messageStyleModule, which the family index does not re-export. Exports UMessage and the UMessageContainerTemplateContext type from the @ultimate/ng/message subpath and the root barrel. Metadata: MESSAGE_METADATA exists in packages/component-metadata/src/records/message.ts with this component as its source path (the record's own content was not audited here); message.api.mdx is a generated page excluded from this record's files. Aura registry key: message.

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
packages/component-metadata/src/records/message.ts: export const MESSAGE_METADATA
packages/component-metadata/src/records/message.ts: packages/ng/src/message/message.ts
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
packages/uix-styles/package.json: "./message": {
packages/ng/src/message/message-style.ts: @ultimate/uix-styles/message
```

## Relationships

package.ultimate.ng.message → [angular.message](angular.message.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng-core.bind (pending cross-batch)
package.ultimate.uix-styles.message (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, style module and behavioral spec exist; source inspection is not a passing test."
  },
  {
    "state": "not-run",
    "behavior": "Bounded Angular product suite for the message family was not executed for this inventory.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/message/*.spec.ts'",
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
