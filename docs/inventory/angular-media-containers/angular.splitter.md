# Angular USplitter

ID: angular.splitter

Framework: angular; availability: public

## Authored interpretation

Resizable template-based panels with per-panel minimums and pointer/keyboard gutters.

## Framework surface

USplitter inputs layout:"horizontal"|"vertical"="horizontal", gutterSize=4, step=5, panelSizes:number[], panelStyle, panelStyleClass, stateKey=null and stateStorage:"session"|"local"="session", plus inherited pt, ptOptions, unstyled and dt. Outputs onResizeStart and onResizeEnd:USplitterResizeEvent, an exported interface {originalEvent:Event;sizes:number[]}. Exported standalone USplitterPanel directive selects ng-template[uSplitterPanel], exposes readonly templateRef:TemplateRef and minSize=0 aliased uSplitterPanelMinSize (numberAttribute). Panel sizes come from panelSizes, falling back to equal shares, and reapply when panelSizes changes; with stateKey they are restored after the first browser render and saved on resize end. A splitter declared inside a panel adds u-splitter-panel-nested to the outer panels. pt sections are host/root, panel, gutter and gutterHandle. A resize keeps the adjacent pair's total and clamps each side to its minSize. Horizontal mouse/touch drag is inverted in right-to-left. ArrowLeft/Right move a horizontal gutter; ArrowDown grows and ArrowUp shrinks the panel above a vertical gutter, repeating every 40 ms until keyup. Destroy clears the repeat timer and document listeners. Selector u-splitter; standalone OnPush component with ViewEncapsulation.None, componentName "splitter", extends UBaseComponent. The local splitterStyleModule, not barrel-exported, takes its css from @ultimate/uix-styles/splitter. Metadata is recorded in @ultimate/component-metadata (component-metadata record). Queries panels via @ContentChildren; a change in panel count reinitializes sizes and restores saved state. Metadata: SPLITTER_METADATA.

## Public exports

@ultimate/ng#USplitter
@ultimate/ng#USplitterPanel
@ultimate/ng#USplitterResizeEvent
@ultimate/ng/splitter#USplitter
@ultimate/ng/splitter#USplitterPanel
@ultimate/ng/splitter#USplitterResizeEvent

## Owned source and evidence

packages/ng/src/splitter/index.ts
packages/ng/src/splitter/splitter-style.ts
packages/ng/src/splitter/splitter.ts

```text
packages/ng/src/splitter/splitter.ts: export class USplitter
packages/ng/src/splitter/index.ts: export { USplitter, USplitterPanel } from "./splitter";
packages/ng/src/index.ts: export * from "@ultimate/ng/splitter";
packages/ng/package.json: "./splitter":
packages/ng/src/splitter/splitter-style.ts: export const splitterStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     splitter,
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/splitter/splitter.ts: export class USplitterPanel
packages/ng/src/splitter/splitter.ts: export interface USplitterResizeEvent
packages/ng/src/splitter/splitter.ts: this.destroyRef.onDestroy(() => {
packages/ng/src/splitter/splitter.ts: this.repeatTimer = setInterval(repeat, 40);
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.splitter (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation, owned types, composition templates, helpers and style adapter exist; source presence is not execution."
  },
  {
    "state": "verified",
    "behavior": "Bounded ten-family Angular product specs passed once (129 tests; Splitter 26).",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/{carousel,galleria,image,image-compare,card,panel,fieldset,splitter,divider,scroll-panel}/*.spec.ts'",
    "outcome": "passed",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "output": "Exit 0. Vitest 4.0.8: 12 files, 129 tests passed (Carousel 9, Galleria 21, Image 7, ImageCompare 7, Card 20, Panel 6, Fieldset 7, Splitter 26, Divider 9, ScrollPanel 17). Angular warnings NG8113 (unused UStepList/UStepPanels in src/g3c1-aura-styles.spec.ts and an all-imports-unused case in src/splitter/splitter.spec.ts), NG8102 on a ?? operator, and NG0912 component ID collision between SsrHostComponent and HostComponent in the splitter panel-wrapper spec.",
    "run": "docs/inventory/angular-media-containers/product-run.json",
    "limitations": "Local Angular unit tests only; not browser/accessibility/visual, Storybook, publication, full package build or remote CI. Coverage includes imported foundations and does not prove exhaustive coverage. Warnings and product observations were not repaired."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs Test step runs root pnpm run test, recursively including Angular ng test --project=ng. Inventory tests are not part of test:scripts; commit 66ad1251, after the pinned revision, adds a separate CI Inventory tests step. Configuration only, no remote run observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional !cancelled() and classification scope != docs; branch protection not observed."
  }
]
```
