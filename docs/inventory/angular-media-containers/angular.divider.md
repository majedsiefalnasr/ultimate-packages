# Angular UDivider

ID: angular.divider

Framework: angular; availability: public

## Authored interpretation

Horizontal or vertical semantic separator with projected content.

## Framework surface

UDivider inputs layout:"horizontal"|"vertical"="horizontal", type:"solid"|"dashed"|"dotted"="solid" and align?:"left"|"center"|"right"|"top"|"bottom"; no outputs. Default ng-content inside a content div; host role=separator and aria-orientation track layout. No public composition class or template directive. Owned source-only dividerStyleModule exports css/classes. Selector u-divider; standalone OnPush component with ViewEncapsulation.None, componentName "divider", extends UBaseComponent (inherited dt, unstyled, pt and ptOptions inputs; pass-through sections are host, root and content; ngOnInit registers theme variables). Style adapter is imported locally, not barrel-exported, and takes its css from @ultimate/uix-styles/divider. Aura preset components registers divider: divider. The source-only style module also exports dividerRootStyle(layout, align), applied as the host's inline alignment style. Metadata: DIVIDER_METADATA.

## Public exports

@ultimate/ng#UDivider
@ultimate/ng/divider#UDivider

## Owned source and evidence

packages/ng/src/divider/index.ts
packages/ng/src/divider/divider-style.ts
packages/ng/src/divider/divider.ts

```text
packages/ng/src/divider/divider.ts: export class UDivider
packages/ng/src/divider/index.ts: export { UDivider } from "./divider";
packages/ng/src/index.ts: export * from "@ultimate/ng/divider";
packages/ng/package.json: "./divider":
packages/ng/src/divider/divider-style.ts: export const dividerStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     divider,
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.divider (pending cross-batch)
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
    "behavior": "Bounded ten-family Angular product specs passed once (129 tests; Divider 9).",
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
