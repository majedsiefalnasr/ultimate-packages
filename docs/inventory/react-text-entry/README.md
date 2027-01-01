# React text entry — issue #111

Implements live [#111](https://github.com/majedsiefalnasr/ultimate-packages/issues/111)
under [#98](https://github.com/majedsiefalnasr/ultimate-packages/issues/98).
Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`.
Start at the [generated index](index.md) and [validation](validation.md).
This is bounded coverage of ten families, not platform closeout.

## Authorship and ownership

Edit `scripts/inventory/react-text-entry.json`, not generated details. The existing
pilot pipeline is reused unchanged. Families: input-text, input-textarea, input-mask,
input-otp, password, float-label, icon-field (UIconField and UInputIcon), input-chips,
mention and input-group (UInputGroup and UInputGroupAddon). Each record owns its component, props and event types, local style
module and private helpers. Specs and stories are explicit supporting-file
exclusions; every other scoped file has an owner. No separately exported hooks or
base factories exist in these roots.

Root and secondary entries resolve to the same records; #106 family identities
are aliases, never same-ticket pending entries. Foundation (`react-core`
base, styling, icons, escape; #149) and theme presets (#151) remain explicitly
pending, linked only where source imports or registry keys support it: the
Aura registry has no inputmask, mention or inputicon key. input-mask links
presets because it registers under the `inputtext` key (ADR-095), and mention
because it registers the Aura `autocomplete` key as an additional preset key
(#207, ADR-105). Mention also links the input-textarea record, whose
`UInputTextarea` it renders, and the react-core and uix-utils helpers it
imports. Every family here has a component-metadata record, and each record links it.

Source observations recorded without repair include: the password `clearIcon`
class is unused and its toggle icons are not keyboard reachable; input-chips
paste skips `onAdd`, trimming, `max` and `readOnly`; input-otp cannot keep an
empty slot between characters; input-mask calls `onChange` when a readOnly input
blurs; and password, input-chips and input-otp emit no class that keeps a
float label raised once they hold a value. These come from reading source, not
from running it. The `input-group` source comments cite ADR-092 for the React
components; the decision that covers them is ADR-094.

Regenerate and validate from the checkout root under Node 24.15.0:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/react-text-entry.json --out docs/inventory/react-text-entry
node --test scripts/inventory/*.test.mjs
pnpm exec eslint scripts/inventory/react-text-entry.test.mjs
pnpm exec prettier --check scripts/inventory/react-text-entry.json scripts/inventory/react-text-entry.test.mjs docs/inventory/react-text-entry
```

## Executed product evidence

**Not run.** The bounded product check

```sh
pnpm --filter @ultimate/react exec vitest run src/input-text/ src/input-textarea/ src/input-mask/ src/input-otp/ src/password/ src/float-label/ src/icon-field/ src/input-chips/ src/mention/ src/input-group/
```

was not executed, neither for #111 nor during the re-read at the revision above
(#327). Only the inventory Node tests for this scope ran. No browser rendering,
build, publication or accessibility testing was done.

`.github/workflows/ci.yml` has a conditional root `pnpm run test` step when scope
is not docs; this is configuration evidence only, not observed CI execution.
The root `test:scripts` glob does not include inventory tests; a separate CI step
runs `node --test scripts/inventory/*.test.mjs`.

## Local review

This describes the original #111 work.

Standards and Spec reviews were done directly, without spawning. Standards: existing
inventory schema reused, no pipeline or product changes, English artifacts, scoped
staging. Spec: props, refs and handlers were read from source; every discovered
file is owned or excluded and each public export is accounted for; generated views
are byte-exact and tested. Owner review remains outstanding.
