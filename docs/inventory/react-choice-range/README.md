# React choice and range — issue #114

Implements live [#114](https://github.com/majedsiefalnasr/ultimate-packages/issues/114)
under [#98](https://github.com/majedsiefalnasr/ultimate-packages/issues/98).
Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`.
Start at the [generated index](index.md) and [validation](validation.md).
This is bounded coverage of ten families, not platform closeout.

## Authorship and ownership

Edit `scripts/inventory/react-choice-range.json`, not generated details. The existing
pilot pipeline is reused unchanged. Families: checkbox, radio-button, toggle-button,
input-switch, select-button, multi-state-checkbox, tri-state-checkbox, rating, slider
and knob. Each record owns its component, props and event types, local style module
and index barrel. The 11 specs, 10 stories and 10 API documentation files are supporting exclusions. Each remaining file has an owner. No separately exported hooks or base factories exist in these roots.

Root and secondary entries resolve to the same records; #106 family identities
are aliases, never same-ticket pending entries. Pending links cover React core, shared styles, Aura presets and component metadata. InputSwitch uses the toggleswitch key and RadioButton uses radiobutton. SelectButton and ToggleButton use hyphenated component names and the registry uses selectbutton and togglebutton. MultiStateCheckbox and TriStateCheckbox have no dedicated Aura key. SelectButton imports ToggleButton. Checkbox tooltip support is through composition.

Regenerate and validate from the checkout root under Node 24.15.0:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/react-choice-range.json --out docs/inventory/react-choice-range
node --test scripts/inventory/*.test.mjs
pnpm exec eslint scripts/inventory/react-choice-range.test.mjs
pnpm exec prettier --check scripts/inventory/react-choice-range.json scripts/inventory/react-choice-range.test.mjs docs/inventory/react-choice-range/README.md
```

## Executed product evidence

```sh
pnpm --filter @ultimate/react exec vitest run src/checkbox/ src/radio-button/ src/toggle-button/ src/input-switch/ src/select-button/ src/multi-state-checkbox/ src/tri-state-checkbox/ src/rating/ src/slider/ src/knob/
```

[Recorded result](product-run.json) under Node v24.15.0 with the existing workspace dependencies and build output

```text
Vitest: Test Files 11 passed (11)
Tests 204 passed (204)
```

This local unit run covers the selected folders. Browser behavior, accessibility, visual rendering, packaging and remote CI remain unverified.

The root `pnpm run test` step in `.github/workflows/ci.yml` depends on non-docs scope. A separate step runs `node --test scripts/inventory/*.test.mjs`.

## Source observations

- Checkbox, RadioButton and InputSwitch use the native input ref for focus and getInput(). Checkbox and RadioButton send value through their change events and omit it on the native input.
- SelectButton supplies identical on and off labels to ToggleButton. The local CSS has no checked-state selector. SelectButton also passes fluid as false and omits invalid.
- MultiStateCheckbox treats falsy selected options as unchecked. TriStateCheckbox forwards only the merged class name to its default icons.
- Rating stars are individually tabbable when enabled. Arrow keys change the value. Clicking the selected star clears it.
- Slider and Knob forward accessible names, support touch and remove listeners on unmount. A touchend or touchcancel for any finger ends a drag. Slider uses a keyboard step of one for a falsy step. Knob emits a number and PageUp and PageDown move by ten.

## Local review

The records were checked against the owned source at the revision above. Owner review remains outstanding.
