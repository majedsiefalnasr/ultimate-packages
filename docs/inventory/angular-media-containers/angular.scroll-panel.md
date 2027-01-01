# Angular UScrollPanel

ID: angular.scroll-panel

Framework: angular; availability: public

## Authored interpretation

Scrollable content container with custom draggable and keyboard-operated scrollbar thumbs.

## Framework surface

UScrollPanel input step=5; no outputs. A named #content template, or else default ng-content, renders in a native scrolling div with hidden native scrollbars; horizontal and vertical focusable role=scrollbar thumbs mirror content position and visible/total ratios with requestAnimationFrame and a 10% minimum thumb size. Public scrollTop(scrollTop:number):void clamps the offset and refresh():void recalculates thumbs. Mouse document listeners drag the chosen axis; focus and last changed scroll axis select arrow-key orientation. setTimer uses one setTimeout at 40 ms per keydown, cleared on keyup, rather than a self-rescheduling repeat loop. Browser-only ngAfterViewInit measures and installs resize handling; DestroyRef removes resize/mouse listeners and cancels frame/timer; ngOnDestroy also removes listeners. uuid generates contentId, bound by both thumbs' aria-controls and as the content div id. scrollPanelStyleModule imports shared structural CSS from @ultimate/uix-styles/scrollpanel and keeps its classes local; focus CSS requests scrollpanel.barfocus.ring.width/offset alongside scrollpanel.bar.focus.ring.* tokens. Selector u-scroll-panel; standalone OnPush component with ViewEncapsulation.None, componentName "scrollpanel", extends UBaseComponent (inherited dt, unstyled, pt and ptOptions inputs; pass-through parts are host, root, contentContainer, content, barX and barY; unstyled skips the classes and the component stylesheet; ngOnInit registers theme variables). Aura preset components registers scrollpanel: scrollPanel; @ultimate/component-metadata records the family. Metadata: SCROLL_PANEL_METADATA. Source observation (not browser-verified): shared CSS in packages/uix-styles/src/scrollpanel/index.ts references scrollpanel.barfocus.ring.width and .offset, which appears to be a typo for scrollpanel.bar.focus.ring.*, so the bar focus outline width and offset likely do not resolve.

## Public exports

@ultimate/ng#UScrollPanel
@ultimate/ng/scroll-panel#UScrollPanel

## Owned source and evidence

packages/ng/src/scroll-panel/index.ts
packages/ng/src/scroll-panel/scroll-panel-style.ts
packages/ng/src/scroll-panel/scroll-panel.ts

```text
packages/ng/src/scroll-panel/scroll-panel.ts: export class UScrollPanel
packages/ng/src/scroll-panel/index.ts: export { UScrollPanel } from "./scroll-panel";
packages/ng/src/index.ts: export * from "@ultimate/ng/scroll-panel";
packages/ng/package.json: "./scroll-panel":
packages/ng/src/scroll-panel/scroll-panel-style.ts: export const scrollPanelStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts: scrollpanel: scrollPanel,
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/scroll-panel/scroll-panel.ts: this.timer = setTimeout(() => this.repeat(bar, step), 40);
packages/ng/src/scroll-panel/scroll-panel.ts: [attr.aria-controls]="contentId"
packages/uix-styles/src/scrollpanel/index.ts: export const style
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-utils.uuid (pending cross-batch)
package.ultimate.uix-styles.scrollpanel (pending cross-batch)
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
    "behavior": "Bounded ten-family Angular product specs passed once (129 tests; ScrollPanel 17).",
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
