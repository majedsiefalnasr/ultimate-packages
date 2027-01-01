# React UTooltip

ID: react.tooltip

Framework: react; availability: public

## Authored interpretation

Tooltip bound to a target element or selector with hover or focus triggers, delays, aria-describedby wiring and escape handling.

## Framework surface

UTooltip is a plain function component, not a forwardRef, returning a ReactElement or null, and is rendered through Portal with the appendTo prop forwarded (Portal falls back to document.body). Barrel exports: UTooltip and type UTooltipProps. UTooltipProps: target (required; ref, element, selector string or string array, where only target[0] is used), content, position (default "right"), event (default "hover"; focus or both), showDelay (0), hideDelay (0), disabled (false), closeOnEscape (false), autoZIndex (true), baseZIndex, autoHide (true), mouseTrack (false), mouseTrackLeft (5), mouseTrackTop (5), appendTo, id (falls back to useId), className, pt, ptOptions and unstyled. Listeners: an effect without a dependency array removes and rebinds them after each render: mouseenter and mouseleave unless event is focus, mousemove as well when mouseTrack is set, focus and blur unless event is hover. show() does nothing when disabled or content is empty, otherwise clears both timers and shows after showDelay; hide() clears both timers and hides after hideDelay. Becoming disabled or losing content hides at once, unmount clears the timers, and the component returns null when content is empty. With autoHide false the pointer may move from the target onto the panel and back without hiding it. Accessibility: the panel has role="tooltip" and aria-hidden, holds an arrow and a text section, and its id is added to the target's aria-describedby while visible and removed afterwards. Escape hides through useGlobalEscapeKey (priority [ESCAPE_PRIORITIES.TOOLTIP, displayOrder]) while visible && closeOnEscape. Placement: a layout effect calls align() after every render while visible. align() uses alignTooltip from @ultimate/uix-utils/dom, which sets inline left and top on the panel and positions the arrow, trying the preferred side, then the opposite and the other two; the position class is swapped to the chosen side unless unstyled. With mouseTrack the panel then follows the pointer. The inline style sets position absolute, display inline-block, width fit-content and pointerEvents, merged with a pass-through root style. Layering: a layout effect sets the "tooltip" z-index on the panel while visible && autoZIndex and clears the same captured element in its cleanup. Style: tooltipStyleModule is a typed StyleModule in tooltip-style.ts, not part of the package barrels; its CSS is the shared @ultimate/uix-styles/tooltip module, which has rules for the root, text, arrow and the four position classes; classes are root, arrow and text. componentName tooltip is passed to useComponentBase; the theme preset lookup resolves the Aura registry key tooltip, which matches it. Metadata: TOOLTIP_METADATA (packages/component-metadata/src/records/tooltip.ts); this source does not import it. tooltip.api.mdx is generated documentation and is excluded.

## Public exports

@ultimate/react#UTooltip
@ultimate/react/tooltip#UTooltip
@ultimate/react#UTooltipProps
@ultimate/react/tooltip#UTooltipProps

## Owned source and evidence

packages/react/src/tooltip/index.ts
packages/react/src/tooltip/tooltip.tsx
packages/react/src/tooltip/tooltip-style.ts

```text
packages/react/src/tooltip/index.ts: export { UTooltip } from
packages/react/src/tooltip/tooltip.tsx: export function UTooltip(
packages/react/src/tooltip/tooltip.tsx: document.querySelector<HTMLElement>(target[0])
packages/react/src/tooltip/tooltip-style.ts: export const tooltipStyleModule: StyleModule
packages/themes/src/presets/aura/index.ts:     tooltip,
packages/react/src/index.ts: export * from "./tooltip";
packages/react/package.json: "./tooltip": {
.github/workflows/ci.yml: run: pnpm run test
packages/react/package.json: "test": "vitest run"
packages/react/src/tooltip/tooltip.tsx: alignTooltip(
packages/component-metadata/src/records/tooltip.ts: export const TOOLTIP_METADATA
packages/react/src/tooltip/tooltip.tsx: from "@ultimate/uix-utils/dom";
packages/react/src/tooltip/tooltip-style.ts: from "@ultimate/uix-styles/tooltip";
packages/react/src/tooltip/tooltip.tsx: role: "tooltip",
```

## Relationships

package.ultimate.react.tooltip → [react.tooltip](react.tooltip.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.react-core.overlay (pending cross-batch)
package.ultimate.react-core.escape (pending cross-batch)
package.ultimate.react-core.zindex (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.uix-styles.tooltip (pending cross-batch)
package.ultimate.uix-utils.dom (pending cross-batch)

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
