# Vue choice and range — issue #115

Implements live [#115](https://github.com/majedsiefalnasr/ultimate-packages/issues/115)
under [#98](https://github.com/majedsiefalnasr/ultimate-packages/issues/98).
Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`.
Start at the [generated index](index.md) and [validation](validation.md).
This is bounded coverage of nine families, not platform closeout.

## Authorship and ownership

Edit `scripts/inventory/vue-choice-range.json`, not generated details. The existing
pilot pipeline is reused unchanged. Families: checkbox, checkbox-group, radio-button, toggle-button,
toggle-switch, select-button, rating, slider and knob. Each record owns its SFC
component, its `createBase*` factory (a public export), and its local style module.
Specs and stories are explicit supporting-file exclusions, as is
`checkbox.api.mdx`; every other scoped file has an owner.

Root and secondary entries resolve to the same records; #115 family identities are
aliases, never same-ticket pending entries. `vue.select-button` links
`package.ultimate.vue.toggle-button`, an alias of the in-ticket `vue.toggle-button`
record it composes. Foundation (`vue-core` base and styling, plus icons for checkbox;
#150) and theme presets (#151) remain explicitly pending. Other pending targets are
linked only where source imports them: each family's own `uix-styles` module (`checkbox` #146, `checkboxgroup`, `radiobutton`,
`toggleswitch`, `rating`, `slider` and `knob`), `uix-utils.root`,
`component-metadata.records` (#153, every family), `vue.ripple` (#142, toggle-button) and `uix-utils.object` (#144,
toggle-button). Eight of the nine families have Aura registry keys (checkbox-group has none), and
four differ from the directory names: `radiobutton`, `selectbutton`, `togglebutton`
and `toggleswitch` (registered style names match these keys).

Source facts recorded without repair include: a checkbox inside a group takes the
group's invalid state on its root class only, not on the input's `aria-invalid`;
radio-button reads `size` and `variant` but not `fluid`; toggle-button treats only
`dValue === true` as active, renders a single space label when either label is empty,
and keeps its classes under `unstyled`; toggle-switch has no `name` prop;
select-button passes constant `{ fluid: false }` so its fluid class is never applied,
never passes `invalid`, writes without an event and emits a synthetic `Event`;
rating's blur handler has no readonly or disabled guard; slider has no ordering guard
between range handles, and gives any orientation other than horizontal vertical
positioning while only "vertical" gets the vertical class; knob emits a bare clamped
number, uses `event.code`, steps PageUp and PageDown by a fixed 10, and divides in
`mapRange` without a guard for `max` equal to `min`.

Regenerate and validate from the checkout root under Node 24.15.0:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/vue-choice-range.json --out docs/inventory/vue-choice-range
node --test scripts/inventory/*.test.mjs
pnpm exec eslint scripts/inventory/vue-choice-range.test.mjs
pnpm exec prettier --check scripts/inventory/vue-choice-range.json scripts/inventory/vue-choice-range.test.mjs docs/inventory/vue-choice-range
```

## Executed product evidence

```sh
pnpm --filter @ultimate/vue exec vitest run src/checkbox/ src/checkbox-group/ src/radio-button/ src/toggle-button/ src/toggle-switch/ src/select-button/ src/rating/ src/slider/ src/knob/
```

**Passed, exit 0**, at the source revision above: Vitest 2.1.9 reported 9 of 9 test
files and 173 of 173 tests passing ([captured run](product-run.json)). No browser
rendering, build, publication or accessibility testing was done.

`.github/workflows/ci.yml` has a conditional root `pnpm run test` step when scope
is not docs, and an "Inventory tests" step that runs
`node --test scripts/inventory/*.test.mjs`; this is configuration evidence only, not
observed CI execution.

## Local review

Standards and Spec reviews were done directly, without spawning. Standards: existing
inventory schema reused, no pipeline or product changes, English artifacts, scoped
staging. Spec: props, emits and handlers were read from source and each recorded fact
was checked against its source line; every discovered file is owned or excluded and
each public export is accounted for; generated views are byte-exact and tested. Owner
review remains outstanding.
