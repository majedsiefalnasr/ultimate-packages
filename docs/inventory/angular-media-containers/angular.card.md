# Angular UCard

ID: angular.card

Framework: angular; availability: public

## Authored interpretation

Content container with optional heading, subtitle, header and footer regions.

## Framework surface

UCard inputs header?:string and subheader?:string; no outputs. Projection regions [card-header], default content and [card-footer], plus content-child TemplateRefs #header, #title, #subtitle, #content and #footer (descendants:false). A #title or #subtitle template takes precedence over header or subheader; without either, that element is not rendered. Header and footer wrappers always render and use display:contents when :empty. The class implements UBlockableUI (type from @ultimate/ng/block-ui) with getBlockableElement() returning the host. No public composition classes or directives. Owned source-only cardStyleModule exports css/classes. Selector u-card; standalone OnPush component with ViewEncapsulation.None, componentName "card", extends UBaseComponent (inherited dt and unstyled inputs; ngOnInit registers theme variables). Style adapter is imported locally, not barrel-exported, and does not import @ultimate/uix-styles. Aura preset components registers card: card. A0 (#170, ADR-077): UCard is the Angular passthrough pilot. It also takes the inherited pt and ptOptions inputs; template regions bind ptm(section) through UBind for header, body, title, subtitle, content and footer, the host binds ptms(["host", "root"]) through the UBind host directive, and it provides U_PARENT_INSTANCE for its descendants. Metadata: CARD_METADATA.

## Public exports

@ultimate/ng#UCard
@ultimate/ng/card#UCard

## Owned source and evidence

packages/ng/src/card/index.ts
packages/ng/src/card/card-style.ts
packages/ng/src/card/card.ts

```text
packages/ng/src/card/card.ts: export class UCard
packages/ng/src/card/index.ts: export { UCard } from "./card";
packages/ng/src/index.ts: export * from "@ultimate/ng/card";
packages/ng/package.json: "./card":
packages/ng/src/card/card-style.ts: export const cardStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     card,
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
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
    "behavior": "Bounded ten-family Angular product specs passed once (129 tests; Card 20).",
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
