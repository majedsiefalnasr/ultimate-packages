# Angular UImageCompare

ID: angular.image-compare

Framework: angular; availability: public

## Authored interpretation

Projected before/after content comparison controlled by a native range slider.

## Framework surface

UImageCompare inputs tabindex?:number, ariaLabelledby?:string, ariaLabel?:string; no outputs. Two projected content regions select [left] and [right]. Native range input min=0, max=100, value=50 binds ariaLabel/ariaLabelledby and [uBind]="ptm('slider')"; the host binds tabindex, both label attributes and UBind host directive attrs from ptms(["host", "root"]), providing U_PARENT_INSTANCE (ADR-077, ADR-079). Its input handler writes the prefix-aware imagecompare.scope.x custom property ($dt; --u-imagecompare-scope-x by default) on the right-region span so the stylesheet's LTR and :dir(rtl) rules compute the clip-path, including after mounted direction changes; a ThemeService theme:change listener rewrites the property under the new prefix; in unstyled mode it writes the directional inline polygon on input. No public composition class or template directive. The source-only imageCompareStyleModule exports css/classes; CSS supplies the initial 50% clip and :dir(rtl) variant. Selector u-image-compare; standalone OnPush component with ViewEncapsulation.None, componentName "imagecompare", extends UBaseComponent (inherited dt, unstyled, pt and ptOptions inputs per ADR-077 and ADR-085). Style adapter imports @ultimate/uix-styles/imagecompare, retains Angular-specific positioning and is not barrel-exported. Aura preset components registers imagecompare: imageCompare; a component-metadata record exists at packages/component-metadata/src/records/image-compare.ts. Metadata: IMAGE_COMPARE_METADATA.

## Public exports

@ultimate/ng#UImageCompare
@ultimate/ng/image-compare#UImageCompare

## Owned source and evidence

packages/ng/src/image-compare/index.ts
packages/ng/src/image-compare/image-compare-style.ts
packages/ng/src/image-compare/image-compare.ts

```text
packages/ng/src/image-compare/image-compare.ts: export class UImageCompare
packages/ng/src/image-compare/index.ts: export { UImageCompare } from "./image-compare";
packages/ng/src/index.ts: export * from "@ultimate/ng/image-compare";
packages/ng/package.json: "./image-compare":
packages/ng/src/image-compare/image-compare-style.ts: export const imageCompareStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts: imagecompare: imageCompare,
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/image-compare/image-compare.ts: const property = $dt("imagecompare.scope.x").name;
packages/ng/src/image-compare/image-compare.ts: this.bindDirective.setAttrs(this.ptms(["host", "root"]));
packages/ng/src/image-compare/image-compare.ts: [uBind]="ptm('slider')"
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.imagecompare (pending cross-batch)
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
    "behavior": "Bounded ten-family Angular product specs passed once (129 tests; ImageCompare 7).",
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
