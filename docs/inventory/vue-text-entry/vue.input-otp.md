# Vue UInputOtp

ID: vue.input-otp

Framework: vue; availability: public

## Authored interpretation

One-time-code entry rendering one native input per character with paste and arrow-key navigation.

## Framework surface

UInputOtp (InputOtp.vue, name "UInputOtp") and createBaseInputOtp (BaseInputOtp.ts) plus inputOtpStyleModule (input-otp-style.ts). Base factory chain: createBaseX extends createBaseInput (vue-core base-input: size, fluid, variant props, resolvedVariant, resolvedFluid) over createBaseEditableHolder (modelValue, defaultValue, update:modelValue, value-change, dValue, writeValue); the factory invokes createBaseInput without the component options and overrides cx() and adds its own mounted() registration for the local style module. The shared base accepts unstyled, dt, pt and ptOptions, but the template binds no pass-through section and the local cx() does not respect unstyled. The inherited size prop is never read by the template. Declared props: readonly, tabindex, length (4), mask, integerOnly, disabled, invalid, name. Emits change ({ originalEvent, value }), focus and blur; keydown is not emitted. v-model writes the joined token string once per edit through writeValue. Template: a root div containing length native inputs (type password when mask, inputmode numeric when integerOnly) each carrying name and aria-invalid; no per-input aria-label is rendered. insertText and deleteContentForward move to the next segment; deleteContentBackward moves to the previous one; ArrowLeft/ArrowRight and Backspace on an empty segment navigate, while ArrowUp/ArrowDown are prevented; the keydown filter for integerOnly uses /^[0-9]$/ while handlePaste uses !isNaN(Number(pastedCode)), a looser check. onClick selects through an untracked setTimeout of 1 ms. Segment class u-input-otp-input only; the u-inputtext class is not applied. Source observation: a multi-character input on a segment other than the first is not truncated, and the integerOnly validation on paste accepts number-like values such as a decimal or whitespace. Style module registered as inputotp. Metadata: INPUT_OTP_METADATA.

## Public exports

@ultimate/vue#UInputOtp
@ultimate/vue/input-otp#UInputOtp
@ultimate/vue#createBaseInputOtp
@ultimate/vue/input-otp#createBaseInputOtp

## Owned source and evidence

packages/vue/src/input-otp/BaseInputOtp.ts
packages/vue/src/input-otp/InputOtp.vue
packages/vue/src/input-otp/index.ts
packages/vue/src/input-otp/input-otp-style.ts

```text
packages/vue/src/input-otp/InputOtp.vue: name: "UInputOtp"
packages/vue/src/input-otp/InputOtp.vue: /^[0-9]$/.test(event.key)
packages/vue/src/input-otp/InputOtp.vue: !isNaN(Number(pastedCode))
packages/vue/src/input-otp/InputOtp.vue: setTimeout(() => event.target.select(), 1)
packages/vue/src/input-otp/input-otp-style.ts: export const inputOtpStyleModule
packages/vue/src/input-otp/BaseInputOtp.ts: export function createBaseInputOtp
packages/vue/src/index.ts: export * from "./input-otp";
packages/vue/package.json: "./input-otp": {
```

## Relationships

package.ultimate.vue.input-otp → [vue.input-otp](vue.input-otp.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, declared props and local style module exist in source with a colocated spec; source inspection is not a passing test."
  },
  {
    "state": "verified",
    "behavior": "The bounded Vue product specs for the text-entry families passed in one local run.",
    "run": "docs/inventory/vue-text-entry/product-run.json",
    "command": "NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/input-text/ src/textarea/ src/input-mask/ src/input-otp/ src/password/ src/input-chips/ src/float-label/ src/ifta-label/ src/icon-field/ src/input-group/ --maxWorkers=1 --no-file-parallelism",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Test Files  10 passed (10)\nTests  137 passed (137)",
    "limitations": "A single local run on Node 24.15.0 with the repository default Vitest config; existing workspace package dist outputs (newer than every non-spec source file) were used, not rebuilt for this run. CSS processing, visuals and browser layout are not verified; not a remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/vue test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. Scoped inventory Node tests run in the separate CI step 'Inventory tests' (node --test scripts/inventory/*.test.mjs, if !cancelled()), not through test:scripts.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
