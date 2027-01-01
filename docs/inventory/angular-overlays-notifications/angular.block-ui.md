# Angular UBlockUI

ID: angular.block-ui

Framework: angular; availability: public

## Authored interpretation

Container that overlays a mask on its projected content (or the viewport) while blocked is true and reports blocked and unblocked transitions.

## Framework surface

Selector u-block-ui; componentName blockui (differs from the block-ui folder name); extends UBaseComponent with UBind as a host directive. Inputs: blocked (false), autoZIndex (true), baseZIndex (0, numberAttribute), fullScreen (false) and target (a UBlockableUI, null or undefined), plus the inherited pt, ptOptions, unstyled and dt. Outputs: onBlocked and onUnblocked. Public methods: block(), unblock() and getElement() (the host element). An effect on blocked calls block() or unblock(); each returns early when already in that state. Host: class u-blockui-container and aria-busy from the isBlocked signal. There is no aria-live or focus handling. Template: projected content plus, while the maskVisible signal is set, a mask div (#mask) holding an optional ng-template #content. With target, the mask element is moved into target.getBlockableElement(), which gets position: relative; a target without that method throws 'Target of UBlockUI must implement getBlockableElement()' (checked after view init, in block() and when mounting). The fullScreen class and the scroll lock are not applied when a target is set. block() sets the state, registers a scroll lock (scrollLockRegistry) when fullScreen and no target, and emits onBlocked before the mask is rendered. A second effect on the maskRef view child, autoZIndex, baseZIndex, target, fullScreen and dt runs once the mask exists. It moves the mask into target, or in the browser onto body while fullScreen is on and back to the host when it turns off, mirroring the dt scope attribute onto the mask; when autoZIndex and blocked, registers ZIndex key modal at 1100 + baseZIndex. unblock() clears the state, releases the scroll lock it took and starts the leave animation: after the next render the mask is removed at once when it has no animation, else on its own animationend (bubbled events are ignored) or after a 300 ms fallback. Removal clears the ZIndex entry, and onUnblocked is emitted after the mask has left the DOM, unless blocked again. ngOnDestroy clears the leave timer and listener, releases the scroll lock and ZIndex entry and removes the mask element, including one moved into a target. A full-screen mask (without a target) is position: fixed and appended to body in the browser. Pass-through sections: host, root and mask. Style module: block-ui-style.ts holds a local CSS string and declares blockUiStyleModule (classes root and mask), which the family index does not re-export; the mask's enter and leave classes (u-overlay-mask-enter-active, u-overlay-mask-leave-active) are styled by @ultimate/uix-styles/base. Exports UBlockUI and the UBlockableUI interface from the @ultimate/ng/block-ui manifest subpath and the root barrel packages/ng/src/index.ts. No dedicated @ultimate/uix-styles export exists for this family. Metadata: BLOCK_UI_METADATA exists in packages/component-metadata/src/records/block-ui.ts with this component as its source path (the record's own content was not audited here); block-ui.api.mdx is a generated page excluded from this record's files. Aura registry key: blockui.

## Public exports

@ultimate/ng#UBlockUI
@ultimate/ng/block-ui#UBlockUI
@ultimate/ng#UBlockableUI
@ultimate/ng/block-ui#UBlockableUI

## Owned source and evidence

packages/ng/src/block-ui/index.ts
packages/ng/src/block-ui/block-ui.ts
packages/ng/src/block-ui/block-ui-style.ts

```text
packages/ng/src/block-ui/block-ui.ts: export class UBlockUI extends UBaseComponent
packages/ng/src/block-ui/block-ui.ts: "[attr.aria-busy]": "isBlocked()"
packages/ng/src/block-ui/block-ui.ts: const autoZIndex = this.autoZIndex();
packages/ng/src/block-ui/block-ui.ts: if (autoZIndex && this.isBlocked()) {
packages/ng/src/block-ui/block-ui.ts: scrollLockRegistry.register(this.lockId);
packages/ng/src/block-ui/block-ui.ts: if (this.fullScreen() && !target) {
packages/ng/src/block-ui/block-ui-style.ts: export const blockUiStyleModule
packages/ng/package.json: "./block-ui": {
packages/ng/src/block-ui/index.ts: export { UBlockUI }
packages/themes/src/presets/aura/index.ts:     blockui: blockUI,
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
packages/component-metadata/src/records/block-ui.ts: export const BLOCK_UI_METADATA
packages/component-metadata/src/records/block-ui.ts: packages/ng/src/block-ui/block-ui.ts
.github/workflows/ci.yml: run: node --test scripts/inventory/*.test.mjs
packages/ng/src/block-ui/block-ui.ts: target = input<UBlockableUI | null | undefined>();
packages/ng/src/block-ui/block-ui.ts: const LEAVE_FALLBACK_MS = 300;
packages/ng/src/block-ui/block-ui.ts: ZIndex.set("modal", mask, MODAL_Z_INDEX + baseZIndex);
packages/ng/src/block-ui/block-ui.ts: this.maskRef()?.nativeElement.remove();
packages/uix-styles/src/base/index.ts: u-overlay-mask-leave-active
```

## Relationships

package.ultimate.ng.block-ui → [angular.block-ui](angular.block-ui.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.uix-utils.scroll-lock (pending cross-batch)
package.ultimate.uix-utils.zindex (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng-core.bind (pending cross-batch)
package.ultimate.uix-styles.base (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, style module and behavioral spec exist; source inspection is not a passing test."
  },
  {
    "state": "not-run",
    "behavior": "Bounded Angular product suite for the block-ui family was not executed for this inventory.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/block-ui/*.spec.ts'",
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
