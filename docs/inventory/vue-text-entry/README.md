# Vue text entry — issue #112

Implements live [#112](https://github.com/majedsiefalnasr/ultimate-packages/issues/112)
under [#98](https://github.com/majedsiefalnasr/ultimate-packages/issues/98).
Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`.
Start at the [generated index](index.md) and [validation](validation.md).
This is bounded coverage of ten families, not platform closeout.

## Authorship and ownership

Edit `scripts/inventory/vue-text-entry.json`, not generated details. The existing
pilot pipeline is reused unchanged. Families: input-text, textarea, input-mask,
input-otp, password, input-chips, float-label, ifta-label, icon-field (UIconField and
UInputIcon) and input-group (UInputGroup and UInputGroupAddon). Each record owns its
SFC component, its `createBase*` factory (a public export), and its local style
module. Specs and stories are explicit supporting-file exclusions; every other scoped
file has an owner.

Root and secondary entries resolve to the same records; #112 family identities are
aliases, never same-ticket pending entries. Foundation (`vue-core` base, styling,
overlay; #150) and theme presets (#151) remain explicitly pending, linked only where
source imports or registry keys support it: the Aura registry has no inputmask key, so
`vue.input-mask` does not link presets; `vue.password` also links `vue-core` overlay
because it imports `Portal`. Every family here has a component-metadata record, and each record links it. The input-text, textarea, float-label, ifta-label, icon-field and input-group style modules import `@ultimate/uix-styles`.

Source facts recorded without repair include: UInputText and UTextarea derive `p-filled` from the value; UInputMask renders a nested UInputText, re-initializes its buffer when mask or slotChar changes, initializes partialPosition in created(), and always emits paste. UFluid now supplies ancestor fluid context. InputOtp does not emit keydown, renders no per-input aria-label and uses different integer checks for keydown and paste. Password has no invalid or name prop, its toggle icons are not keyboard reachable, and clearIcon is unused. InputChips extends createBaseComponent directly, drops fallthrough attributes, emits add (the full array) on paste, Enter, separator and blur-add, and does not enforce max on paste or blur-add. The shared label/group styles select current class names including p-filled and p-invalid, but no Vue style resolver emits p-inputwrapper-focus. Inherited size is read by InputText, Textarea and InputMask, but not InputOtp or Password.

Additional source observations, not verified in a browser, include a potentially stale value-derived filled state for defaultValue-only InputText and Textarea, lack of unstyled handling in the local Password and InputOtp class resolvers, unaligned body-ported Password feedback, and InputChips exceeding max or accepting duplicates within a pasted batch.

Regenerate and validate from the checkout root under Node 24.15.0:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/vue-text-entry.json --out docs/inventory/vue-text-entry
node --test scripts/inventory/*.test.mjs
pnpm exec eslint scripts/inventory/vue-text-entry.test.mjs
pnpm exec prettier --check scripts/inventory/vue-text-entry.json scripts/inventory/vue-text-entry.test.mjs docs/inventory/vue-text-entry
```

## Executed product evidence

```sh
NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/input-text/ src/textarea/ src/input-mask/ src/input-otp/ src/password/ src/input-chips/ src/float-label/ src/ifta-label/ src/icon-field/ src/input-group/ --maxWorkers=1 --no-file-parallelism
```

Passed on Node 24.15.0 at the source revision: 10 files and 137 tests, with the repository default Vitest config and existing workspace package `dist` outputs (newer than every non-spec source file; no build was run). See [product-run.json](product-run.json). Visual CSS, browser layout and accessibility in a browser are not verified, and no remote CI run was observed. The conditional non-docs root `pnpm run test` step and separate "Inventory tests" step in `.github/workflows/ci.yml` provide workflow configuration evidence.

## Local review

Standards and Spec reviews were done directly, without spawning. Standards: existing
inventory schema reused, no pipeline or product changes, English artifacts, scoped
staging. Spec: props, emits and handlers were read from source and each recorded fact
was checked against its source line; every discovered file is owned or excluded and
each public export is accounted for; generated views are byte-exact and tested. Owner
review remains outstanding.
