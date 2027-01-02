# React UBlockUI

ID: react.block-ui

Framework: react; availability: public

## Authored interpretation

Wrapper that overlays its content with a blocking mask, optionally full screen with a body scroll lock.

## Framework surface

UBlockUI is React.forwardRef<UBlockUIHandle, UBlockUIProps> and portals only a fullScreen mask. The ref is an imperative handle { block, unblock, getElement }, set with useImperativeHandle; getElement returns the root div. Barrel exports: UBlockUI and types UBlockUIProps and UBlockUIHandle. UBlockUIProps extends the div attributes without children: blocked (default false), autoZIndex (true), baseZIndex (0), fullScreen (false), template (node or function of the props, rendered inside the mask), onBlocked, onUnblocked, children, unstyled, pt and ptOptions (pass-through name blockui, sections root and mask). className, style and other native attributes go to the root. State: block() does nothing when already blocked; otherwise it cancels a pending leave, shows the mask, and when fullScreen registers a scroll lock, remembers document.activeElement and blurs it, then calls onBlocked. unblock() does nothing when not blocked; otherwise it releases the lock, restores focus and starts the leave. An effect on [blocked] calls block() or unblock(), so blocked on first render runs the block branch on mount; the handle can block independently of the prop until blocked next changes. Leave: the mask is removed on its own animationend, after a 300 ms fallback timer, or at once when it has no CSS animation; onUnblocked is called after the mask is gone. Unmount clears the timer and listener and releases the lock without calling onUnblocked. A module-level counter instanceCount is incremented in the useRef initial-value expression, which is evaluated on every render, so it advances on every render while only the first id is kept. Layering: a layout effect sets the mask z-index while it is shown and autoZIndex is set, in the "modal" bucket when fullScreen and "overlay" otherwise, with baseZIndex || Z_INDEX_BUCKETS[key] as the base; its cleanup clears the captured mask element, so the ZIndex entry is reverted. Rendering: the root div has aria-busy set from the internal blocked state (prop or handle), and a native attribute or pt value can override it. The mask has no role and no focus trap, and children are not made inert. A fullScreen mask is rendered with position fixed in a portal on body after mount; the server output has it in place. Style: blockUiStyleModule is an untyped style module (a plain { css, classes } object) in block-ui-style.ts, not part of the package barrels. Its CSS reads the mask and blockui tokens through dt(): .u-blockui-container is position relative, .u-blockui-mask ends up position absolute with flex centring, and .u-blockui-mask.u-blockui-mask-document is position fixed. Classes: root and mask; the mask also takes u-overlay-mask-enter-active or u-overlay-mask-leave-active, whose motion comes from the shared base styles registered by react-core. No @ultimate/uix-styles entry exists for block-ui, and no source file in this family imports @ultimate/uix-styles. componentName block-ui is passed to useComponentBase together with blockUiStyleModule; the Aura registry key blockui differs from the componentName block-ui, and the theme preset lookup still resolves it because presetKey in @ultimate/uix-styled strips the hyphens. Metadata: BLOCK_UI_METADATA (packages/component-metadata/src/records/block-ui.ts) records the props, the two callbacks and aria-busy, with style componentName blockui; this source does not import it.

## Public exports

@ultimate/react#UBlockUI
@ultimate/react/block-ui#UBlockUI
@ultimate/react#UBlockUIProps
@ultimate/react/block-ui#UBlockUIProps
@ultimate/react#UBlockUIHandle
@ultimate/react/block-ui#UBlockUIHandle

## Owned source and evidence

packages/react/src/block-ui/index.ts
packages/react/src/block-ui/block-ui.tsx
packages/react/src/block-ui/block-ui-style.ts

```text
packages/react/src/block-ui/index.ts: export { UBlockUI } from
packages/react/src/block-ui/block-ui.tsx: let instanceCount = 0;
packages/react/src/block-ui/block-ui.tsx: `u-block-ui-${++instanceCount}`
packages/react/src/block-ui/block-ui.tsx: if (fullScreenRef.current) {
packages/react/src/block-ui/block-ui.tsx: "aria-busy": isBlocked,
packages/react/src/block-ui/block-ui.tsx: const key = fullScreen ? "modal" : "overlay";
packages/react/src/block-ui/block-ui-style.ts: export const blockUiStyleModule = { css, classes };
packages/themes/src/presets/aura/index.ts:     blockui: blockUI,
packages/react/src/index.ts: export * from "./block-ui";
packages/react/package.json: "./block-ui": {
.github/workflows/ci.yml: run: pnpm run test
packages/react/package.json: "test": "vitest run"
packages/component-metadata/src/records/block-ui.ts: export const BLOCK_UI_METADATA
packages/react/src/block-ui/block-ui.tsx: React.forwardRef<UBlockUIHandle, UBlockUIProps>
packages/react/src/block-ui/block-ui.tsx: return () => clearZIndex(mask);
packages/react/src/block-ui/block-ui-style.ts: .u-blockui-mask{position: absolute;}
packages/uix-styled/src/stylesheet/theme-variables.ts: return componentName.replaceAll("-", "");
```

## Relationships

package.ultimate.react.block-ui → [react.block-ui](react.block-ui.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.react-core.zindex (pending cross-batch)
package.ultimate.react-core.scroll-lock (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, declared props and local style module exist in source with a colocated spec; source inspection is not a passing test."
  },
  {
    "state": "not-run",
    "behavior": "Bounded React product specs for the overlay and notification families were not executed for this inventory.",
    "command": "pnpm --filter @ultimate/react exec vitest run src/dialog/ src/drawer/ src/popover/ src/confirm-dialog/ src/confirm-popup/ src/tooltip/ src/toast/ src/message/ src/block-ui/",
    "outcome": "not-run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "limitations": "Not run for this inventory update; runtime statements in the record are read from source. Presence of spec files is not pass evidence."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/react test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. The scoped inventory Node test is not a product test: it is outside test:scripts (provenance-only glob) and runs in the workflow's separate Inventory tests step.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
