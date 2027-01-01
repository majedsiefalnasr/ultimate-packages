# Angular UIftaLabel

ID: angular.ifta-label

Framework: angular; availability: public

## Authored interpretation

Container for a projected label and control using the inline top-aligned label layout.

## Framework surface

Component selector u-ifta-label; standalone, OnPush, ViewEncapsulation.None; extends UBaseComponent; template projects content; no own inputs or outputs. Host class cx('root') = 'u-ifta-label'. The root is bound through the UBind host directive (ptms host and root in ngAfterViewChecked) and the component provides itself as U_PARENT_INSTANCE. componentName iftalabel; Theme identity iftalabel matches the Aura components registry. The style module is the shared @ultimate/uix-styles/iftalabel module (ADR-082, ADR-092) plus one Angular-only rule, .u-ifta-label:has(.ng-invalid.ng-dirty) label; it selects descendants by the classes the siblings emit (u-inputtext, u-textarea, u-input-icon, p-invalid and p-inputwrapper-focus). No component emits p-inputwrapper-focus yet, so the focus colour reaches plain inputs and textareas only. Public API: UIftaLabel (class). Owned source-only declaration: iftaLabelStyleModule (no class-parameter interface). Layout-only wrapper: template is <ng-content>, no ControlValueAccessor or model tier; it extends UBaseComponent so it inherits dt, unstyled and pt. Also exposed via @ultimate/ng/ifta-label. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Metadata: IFTA_LABEL_METADATA.

## Public exports

@ultimate/ng#UIftaLabel
@ultimate/ng/ifta-label#UIftaLabel

## Owned source and evidence

packages/ng/src/ifta-label/index.ts
packages/ng/src/ifta-label/ifta-label.ts
packages/ng/src/ifta-label/ifta-label-style.ts

```text
packages/ng/src/ifta-label/index.ts: export { UIftaLabel }
packages/ng/src/ifta-label/ifta-label.ts: export class UIftaLabel extends UBaseComponent
packages/ng/src/ifta-label/ifta-label.ts: selector: "u-ifta-label"
packages/ng/src/ifta-label/ifta-label-style.ts: export const iftaLabelStyleModule
packages/themes/src/presets/aura/index.ts: iftalabel: iftaLabel
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
```

## Relationships

package.ultimate.ng.ifta-label → [angular.ifta-label](angular.ifta-label.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.iftalabel (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component or directive, local style module and behavioral spec exist; source inspection is not a passing test."
  },
  {
    "state": "not-run",
    "behavior": "Bounded Angular product suite for the text-entry families was not executed for this inventory.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/{input-text,textarea,input-mask,input-otp,password,float-label,ifta-label,icon-field,input-group}/*.spec.ts'",
    "outcome": "not-run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "limitations": "Not run during this inventory re-read (source-only audit; ng test, build and Storybook were not executed). The #107 record of a compile-time failure of this suite at 4ad39332 covered other families at another revision and is not evidence for this one. No product or host repair attempted; presence of spec files is not pass evidence."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/ng test. This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. A separate CI Inventory tests step runs node --test scripts/inventory/*.test.mjs when not cancelled.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
