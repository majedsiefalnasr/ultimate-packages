# Angular UInputOtp

ID: angular.input-otp

Framework: angular; availability: public

## Authored interpretation

One-time-code entry rendering one single-character native input per segment backed by one string model value.

## Framework surface

Component selector u-input-otp; standalone, OnPush, ViewEncapsulation.None; extends UBaseEditableHolder (not UBaseInput) and provides NG_VALUE_ACCESSOR via forwardRef. Template loops over range() rendering native inputs with maxlength 1, type from inputType() (password when mask), inputmode from inputMode() (numeric when integerOnly), disabled/readonly attributes and input, keydown, paste and focus handlers. Signal inputs: length (4), mask, integerOnly, readonly. Outputs: onChange: output<{ value: string }>(), onFocus: output<Event>(), onBlur: output<Event>(); onChange and onFocus have emit sites, onBlur is declared but has no emit site in this source. Public readonly computed inputMode and inputType. Local private tokens signal holds one character per segment; keyboard navigation (ArrowLeft/ArrowRight/Backspace via sibling traversal), integerOnly keydown filtering and paste splitting are implemented; writeControlValue override populates tokens. It inherits disabled and the CVA methods from UBaseEditableHolder and modelValue/$filled from UModelHolder, not the UBaseInput signal inputs. componentName inputotp; Theme identity inputotp matches the Aura components registry. Public API: UInputOtp (class). Segment inputs use cx('pcInputText') = 'u-inputtext u-inputotp-input' (class-name coupling to inputtext, no import). Owned source-only declarations: InputOtpClassesParams (Record<string, never>), inputOtpStyleModule. The doc comment records omitted upstream inputTemplate and passthrough. Inherits dt: Record<string, unknown>|undefined and unstyled: boolean|undefined from UBaseComponent, which reads both: $unstyled resolves unstyled() ?? config.unstyled(), making cx() return undefined and skipping registerThemeVariables, registerSharedBase, registerBoxModel and registerComponentCss while true (still registering registerHiddenAccessible and registerIconSpin), with a constructor effect re-running registerStyles() if it becomes false; a second effect applies non-empty dt via ScopedTheme and a pc* host attribute (skipped on SSR via isPlatformServer). Also exposed via @ultimate/ng/input-otp. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Metadata: INPUT_OTP_METADATA.

## Public exports

@ultimate/ng#UInputOtp
@ultimate/ng/input-otp#UInputOtp

## Owned source and evidence

packages/ng/src/input-otp/index.ts
packages/ng/src/input-otp/input-otp.ts
packages/ng/src/input-otp/input-otp-style.ts

```text
packages/ng/src/input-otp/index.ts: export { UInputOtp }
packages/ng/src/input-otp/input-otp.ts: export class UInputOtp extends UBaseEditableHolder
packages/ng/src/input-otp/input-otp.ts: selector: "u-input-otp"
packages/ng/src/input-otp/input-otp.ts: onChange = output<{ value: string }>();
packages/ng/src/input-otp/input-otp.ts: onBlur = output<Event>();
packages/ng/src/input-otp/input-otp.ts: override writeControlValue
packages/ng/src/input-otp/input-otp-style.ts: export type InputOtpClassesParams
packages/ng/src/input-otp/input-otp-style.ts: export const inputOtpStyleModule
packages/ng/src/input-otp/input-otp-style.ts: pcInputText: "u-inputtext u-inputotp-input"
packages/themes/src/presets/aura/index.ts: inputotp: inputOtp
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
```

## Relationships

package.ultimate.ng.input-otp → [angular.input-otp](angular.input-otp.md) (reconciled family alias)
package.ultimate.ng-core.base-editable-holder (pending cross-batch)
package.ultimate.ng-core.model-holder (pending cross-batch)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.uix-styles.inputtext (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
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
