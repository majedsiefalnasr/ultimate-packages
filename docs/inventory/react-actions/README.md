# React actions and identity — issue #108

Implements live [#108](https://github.com/majedsiefalnasr/ultimate-packages/issues/108)
under [#98](https://github.com/majedsiefalnasr/ultimate-packages/issues/98).
Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`.
Start at the [generated index](index.md) and [validation](validation.md).
This is bounded coverage, not platform closeout, parity or defect-free certification.

## Authorship and ownership

Edit `scripts/inventory/react-actions.json`, not generated details. The existing
pilot pipeline and #107 family-alias resolution are reused unchanged. `react.button`
retains its pilot identity. Each component owns its props type, forwarded ref,
local style module and private rendering/state helpers; toolbar's named content
props and wrapper children are composition, not folder-derived extra components.
All scoped files have an owner or explicit supporting-file exclusion. There are
no separately exported custom hooks or base factories within these roots.

Root and secondary entry aliases resolve to the same records. #106 reconciled
family identities are aliases, never same-ticket pending entries. Foundation,
icons, styling, theme, metadata, menu and tooltip details belonging to other
tickets remain explicitly pending with links in validation; source relationship
interpretation here does not complete those tickets. Historical style comments
claiming missing shared modules are not used as current availability evidence.

Regenerate and validate from the checkout root under Node 24.15.0:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/react-actions.json --out docs/inventory/react-actions
node --test scripts/inventory/*.test.mjs
pnpm exec eslint scripts/inventory/react-actions.test.mjs
pnpm exec prettier --check scripts/inventory/react-actions.json scripts/inventory/react-actions.test.mjs docs/inventory/react-actions
```

## Executed product evidence

Nine records, re-read against source at the revision above. Node v24.15.0, in
this worktree with its existing dependencies and workspace build output:

```sh
pnpm --filter @ultimate/react exec vitest run src/button/ src/button-group/ src/split-button/ src/avatar/ src/avatar-group/ src/badge/ src/chip/ src/tag/ src/toolbar/
```

**Passed: 10 test files, 97 tests.** Recorded in [product-run.json](product-run.json).
These are local jsdom unit tests; browser rendering, package build, publication
and accessibility coverage were not exercised.

`.github/workflows/ci.yml` runs the root `pnpm run test` step when scope is not
docs, and a separate step runs `node --test scripts/inventory/*.test.mjs`. This
is configuration evidence only, not observed CI execution or merge protection.

## Source observations

- `UChip` adds `.p-disabled` while disabled, but neither the shared base nor chip
  styles define that class, and its remove `role=button` control does not handle Space.
- `USplitButton`'s dropdown button has no `aria-label` and no `aria-expanded`.
- `UToolbar` sets `role=toolbar` without arrow-key or roving-tabindex handling.

## Local review

The scope was first reviewed directly against the inventory standards and the
ticket. At the current revision the records were re-read against source; owner
review is separate and remains outstanding.
