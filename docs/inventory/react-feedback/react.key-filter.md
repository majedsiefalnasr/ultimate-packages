# useKeyFilter

ID: react.key-filter

Framework: react; availability: public

## Authored interpretation

Filters input keypress and paste events.

## Framework surface

useKeyFilter(inputRef, options) returns void. UseKeyFilterOptions accepts pattern?: RegExp | UKeyFilterPattern, validateOnly=false, when=true and onValidate?(valid, event). UKeyFilterPattern presets are pint, int, pnum, money, num, hex, email, alpha and alphanum, each tested against one character. Enabled effects attach keypress, beforeinput, paste and input listeners to an input or textarea and remove them on cleanup. Only the typed key is tested; modifiers and named keys bypass; Android uses beforeinput instead of keypress; validateOnly leaves keys and paste alone and reports the whole value through onValidate. Stateful custom regex lastIndex is not reset. No local style module or useComponentBase. Metadata: KEY_FILTER_METADATA.

## Public exports

@ultimate/react#useKeyFilter
@ultimate/react/key-filter#useKeyFilter
@ultimate/react#UseKeyFilterOptions
@ultimate/react/key-filter#UseKeyFilterOptions
@ultimate/react#UKeyFilterPattern
@ultimate/react/key-filter#UKeyFilterPattern

## Owned source and evidence

packages/react/src/key-filter/index.ts
packages/react/src/key-filter/key-filter.ts

```text
packages/react/src/key-filter/key-filter.ts: useKeyFilter
packages/react/src/key-filter/index.ts: useKeyFilter
packages/react/src/key-filter/key-filter.spec.tsx: describe(
```

## Relationships

package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implements the described surface."
  },
  {
    "state": "verified",
    "behavior": "The scoped React feedback run passed (12 files, 138 tests). This is the aggregate result for the scope.",
    "command": "pnpm --filter @ultimate/react exec vitest run src/progress-bar/ src/progress-spinner/ src/meter-group/ src/skeleton/ src/terminal/ src/inplace/ src/scroll-top/ src/deferred-content/ src/key-filter/ src/style-class/ src/ripple/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 12 passed (12)\nTests 138 passed (138)",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-feedback/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "The configured non-docs CI Test step invokes root pnpm run test, which recursively includes React vitest run, subject to conditions and prerequisites; no remote execution or branch protection is asserted.",
    "workflow": ".github/workflows/ci.yml"
  }
]
```
