# Angular UImage

ID: angular.image

Framework: angular; availability: public

## Authored interpretation

Image with optional preview overlay, rotation and zoom controls.

## Framework surface

UImage inputs src?:string, alt?:string, width?:string, height?:string, preview=false. Outputs onShow:void, onHide:void, onImageError:Event. No projected content or public template override. A plain img binds src/alt/width/height and error; preview adds a native Zoom image button, then an @if mask with UOverlay appendTo="body", dialog aria-modal, UFocusTrap toolbar, rotate-right/left, zoom-out/in and UTimesIcon close controls. Preview img reuses src without an alt binding. Protected rotate methods adjust 90 degrees; scale starts at 1 with step 0.1, min 0.5 and max 1.5; disabled comparisons test the next value <=min or >=max. Because of floating-point steps, zoom-in stops at about 1.4 (1.5 is not reached) while zoom-out reaches about 0.5. Mask click, local Escape or the shared escapeRegistry/displayOrderRegistry at ESCAPE_PRIORITIES.IMAGE close the preview, reset rotate/scale and emit onHide; opening emits onShow and queues close-button focus. Source-only imageDisplayOrderUid allocates registry IDs and destroy unregisters them. Owned source-only imageStyleModule exports css/classes. Selector u-image; standalone OnPush component with ViewEncapsulation.None, componentName "image", extends UBaseComponent (inherited dt, unstyled, pt and ptOptions inputs; this component's template applies no pass-through section; ngOnInit registers theme variables). Style adapter is imported locally, not barrel-exported, and does not import @ultimate/uix-styles. Aura preset components registers image: image. Metadata: IMAGE_METADATA.

## Public exports

@ultimate/ng#UImage
@ultimate/ng/image#UImage

## Owned source and evidence

packages/ng/src/image/index.ts
packages/ng/src/image/image-style.ts
packages/ng/src/image/image.ts

```text
packages/ng/src/image/image.ts: export class UImage
packages/ng/src/image/index.ts: export { UImage } from "./image";
packages/ng/src/index.ts: export * from "@ultimate/ng/image";
packages/ng/package.json: "./image":
packages/ng/src/image/image-style.ts: export const imageStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     image,
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/image/image.ts: () => this.scale() + this.zoomSettings.step >= this.zoomSettings.max
packages/ng/src/image/image.ts: escapeRegistry.register(ESCAPE_PRIORITIES.IMAGE
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.ng-core.overlay (pending cross-batch)
package.ultimate.ng-core.focus-trap (pending cross-batch)
package.ultimate.ng-core.icons (pending cross-batch)
package.ultimate.uix-utils.escape (pending cross-batch)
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
    "behavior": "Bounded ten-family Angular product specs passed once (129 tests; Image 7).",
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
