# Angular UAccordion

ID: angular.accordion

Framework: angular; availability: public

## Authored interpretation

Data-model-driven collapsible panel disclosure with one shared content template.

## Framework surface

Selector u-accordion; one standalone UAccordion, not separate panel/header/content components. Public UAccordionPanel has required value: string | number, header?: string, disabled?: boolean; UAccordionTabEvent has originalEvent?: Event and index: string | number (the panel value, not positional index); UAccordionContentContext has $implicit: UAccordionPanel. Inputs panels: UAccordionPanel[] = [], multiple=false (booleanAttribute), value: string | number | (string | number)[] | undefined. Outputs valueChange of that same value union and onOpen/onClose: UAccordionTabEvent. ContentChild panelContent uses descendants:false and TemplateRef<UAccordionContentContext>, instantiated only for active panels. internalValue is fallback when value() is nullish; clicks update internal state and emit even with external value supplied. Multiple mode starts from an array or [], single mode toggles matching value to undefined. Disabled headers ignore interaction; click/Enter/Space toggle and preventDefault; headers expose role=button, aria-expanded/disabled and native Tab order, not arrow-key roving. AccordionClassesParams (active?/disabled?) and accordionStyleModule are source-only exports, absent from family barrel. All owned components inherit dt, unstyled, pt and ptOptions from UBaseComponent. Instance/global unstyled skips theme and component CSS registration and cx() classes; dt writes scoped variables. These templates bind no pt sections. When styled, base ngOnInit registers theme variables and local structural CSS under componentName=accordion; local dt() token CSS and Aura accordion registration establish an indirect theme relationship, not a direct themes import or rendered-theme proof. No direct UIX style import, owned factories, base classes, hooks, separate directives were found. Consumer availability: @ultimate/ng#UAccordion, @ultimate/ng/accordion#UAccordion, @ultimate/ng#UAccordionPanel, @ultimate/ng/accordion#UAccordionPanel, @ultimate/ng#UAccordionTabEvent, @ultimate/ng/accordion#UAccordionTabEvent, @ultimate/ng#UAccordionContentContext, @ultimate/ng/accordion#UAccordionContentContext. Manifest dist targets declare consumer entries, not verified publication/build artifacts. All remaining local css/classes constants, signals, DI references, DOM handlers and private/protected helpers in owned files belong to this family, not independent public products. Prime source comments are neutral provenance references only. Metadata: ACCORDION_METADATA.

## Public exports

@ultimate/ng#UAccordion
@ultimate/ng/accordion#UAccordion
@ultimate/ng#UAccordionPanel
@ultimate/ng/accordion#UAccordionPanel
@ultimate/ng#UAccordionTabEvent
@ultimate/ng/accordion#UAccordionTabEvent
@ultimate/ng#UAccordionContentContext
@ultimate/ng/accordion#UAccordionContentContext

## Owned source and evidence

packages/ng/src/accordion/accordion-style.ts
packages/ng/src/accordion/accordion.ts
packages/ng/src/accordion/index.ts

```text
packages/ng/src/accordion/index.ts: export { UAccordion } from "./accordion";
packages/ng/src/index.ts: export * from "@ultimate/ng/accordion";
packages/ng/package.json: "./accordion"
packages/ng/src/accordion/accordion-style.ts: export const accordionStyleModule = { css, classes };
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     accordion,
packages/ng/src/accordion/accordion.ts: export class UAccordion extends UBaseComponent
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
    "behavior": "Source implementation, public composition/types and local style adapters exist; source evidence alone is not execution."
  },
  {
    "state": "verified",
    "behavior": "The full Angular package spec suite, including this record’s specs where they exist, passed once at this revision.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0. Test Files 107 passed (107); Tests 1670 passed (1670). Angular warnings NG8113 and NG8102 and runtime NG0912 notices from test hosts were printed.",
    "run": "docs/inventory/angular-disclosure-steps/product-run.json",
    "limitations": "Node 24.15.0, full Angular package suite in one run, against already-built workspace packages/*/dist (not rebuilt in this run). Only the assertions in the spec files are verified; the authored surface is source inspection. No browser, visual or remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configuration only: the CI Test step runs root pnpm run test, which includes @ultimate/ng ng test, and the Inventory tests step runs node --test scripts/inventory/*.test.mjs. No remote run or branch protection was observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "The Test step is conditional on classification scope != docs and !cancelled(); the Inventory tests step on !cancelled() only."
  }
]
```
