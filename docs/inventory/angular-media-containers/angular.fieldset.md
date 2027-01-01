# Angular UFieldset

ID: angular.fieldset

Framework: angular; availability: public

## Authored interpretation

Native fieldset container with optional collapsible legend controls.

## Framework surface

UFieldset inputs legend?:string, toggleable=false and collapsed=false; output collapsedChange:boolean. Native fieldset/legend markup, a toggleable native legend button and default ng-content; no public composition directive or named template. Click and Enter/Space toggle, plus/minus text marks state, and @if removes collapsed content. Private toggledCollapsed overrides the collapsed input after the first toggle. uuid supplies content ID used by aria-controls; the rendered content container has role=region and aria-labelledby set to the toggle-button ID, which exists only when toggleable. Owned source-only fieldsetStyleModule exports css/classes. Selector u-fieldset; standalone OnPush component with ViewEncapsulation.None, componentName "fieldset", extends UBaseComponent (inherited dt, unstyled, pt and ptOptions inputs; this component's template applies no pass-through section; ngOnInit registers theme variables). Style adapter is imported locally, not barrel-exported, and does not import @ultimate/uix-styles. Aura preset components registers fieldset: fieldset. Metadata: FIELDSET_METADATA. Source observation (not browser-verified): with toggleable=false the content region's aria-labelledby references a toggle-button ID that no element has.

## Public exports

@ultimate/ng#UFieldset
@ultimate/ng/fieldset#UFieldset

## Owned source and evidence

packages/ng/src/fieldset/index.ts
packages/ng/src/fieldset/fieldset-style.ts
packages/ng/src/fieldset/fieldset.ts

```text
packages/ng/src/fieldset/fieldset.ts: export class UFieldset
packages/ng/src/fieldset/index.ts: export { UFieldset } from "./fieldset";
packages/ng/src/index.ts: export * from "@ultimate/ng/fieldset";
packages/ng/package.json: "./fieldset":
packages/ng/src/fieldset/fieldset-style.ts: export const fieldsetStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     fieldset,
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/fieldset/fieldset.ts: protected readonly isCollapsed = computed(() => this.toggledCollapsed() ?? this.collapsed());
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-utils.uuid (pending cross-batch)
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
    "behavior": "Bounded ten-family Angular product specs passed once (129 tests; Fieldset 7).",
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
