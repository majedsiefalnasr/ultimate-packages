# Vue UPassword

ID: vue.password

Framework: vue; availability: public

## Authored interpretation

Password input with strength feedback overlay and optional visibility toggle.

## Framework surface

UPassword (Password.vue, name "UPassword") and createBasePassword (BasePassword.ts) plus passwordStyleModule and PasswordClassesParams (password-style.ts). Base factory chain: createBaseX extends createBaseInput (vue-core base-input: size, fluid, variant props, resolvedVariant, resolvedFluid) over createBaseEditableHolder (modelValue, defaultValue, update:modelValue, value-change, dValue, writeValue); the factory invokes createBaseInput without the component options and overrides cx() and adds its own mounted() registration for the local style module. The shared base accepts unstyled, dt, pt and ptOptions, but the template binds no pass-through section and the local cx() does not respect unstyled. The inherited size prop is never read by the template. Declared props: feedback (true), toggleMask, promptLabel, weakLabel, mediumLabel, strongLabel, mediumRegex, strongRegex, placeholder, disabled, inputId, ariaLabel, ariaLabelledby, appendTo ("body"). It declares no invalid or name prop and the template renders no aria-invalid. Emits change (the native event, not a { originalEvent, value } object), focus and blur; v-model through writeValue. Template: root div (cx root with filled, fluid, disabled, so p-filled is applied), input, optional toggle svg icons with role="button" and aria-label but only an @click handler (no tabindex or key handler), an overlay with role="dialog" rendered through Portal (UPortal from vue-core overlay) when feedback is on and the overlay is visible, and an always-rendered u-hidden-accessible aria-live span. Strength: empty 0, strongRegex 3, mediumRegex 2, otherwise 1; Escape is detected on keyup via event.code. The clearIcon class is defined in the style module but no template uses it. The root also carries the u-component class. Source observation: the toggle has no keyboard handler and does not honor disabled; the feedback overlay defaults to appendTo body and position absolute with top/left 0, but has no alignment or z-index handling. Style module registered as password. Metadata: PASSWORD_METADATA.

## Public exports

@ultimate/vue#UPassword
@ultimate/vue/password#UPassword
@ultimate/vue#createBasePassword
@ultimate/vue/password#createBasePassword

## Owned source and evidence

packages/vue/src/password/BasePassword.ts
packages/vue/src/password/Password.vue
packages/vue/src/password/index.ts
packages/vue/src/password/password-style.ts

```text
packages/vue/src/password/Password.vue: name: "UPassword"
packages/vue/src/password/Password.vue: role="button"
packages/vue/src/password/Password.vue: event.code === "Escape"
packages/vue/src/password/Password.vue: this.$emit("change", event);
packages/vue/src/password/password-style.ts: export const passwordStyleModule
packages/vue/src/password/password-style.ts: clearIcon:
packages/vue/src/password/BasePassword.ts: export function createBasePassword
packages/vue/src/index.ts: export * from "./password";
packages/vue/package.json: "./password": {
```

## Relationships

package.ultimate.vue.password → [vue.password](vue.password.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.vue-core.overlay (pending cross-batch)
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
