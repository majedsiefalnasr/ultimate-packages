# Component base hook

ID: reactcore.base

Framework: react; availability: public

## Authored interpretation

Hook that registers a component style module and returns a cx resolver turning style-module class entries into class strings.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports useComponentBase and the types ClassValue, StyleModule and ComponentBaseOptions. cx(key, params) resolves a function or string entry of styleModule.classes through classNames and returns undefined for unknown keys. ComponentBaseOptions gains unstyled; useComponentBase returns { cx, isUnstyled } and cx returns undefined while unstyled (ADR-085). ComponentBaseOptions also takes an optional additionalPresetKeys list, which useComponentBase passes to useComponentStyle (ticket #207, ADR-105). React has no per-instance dt. createPassThrough(componentName, { props, state, parent, hostName }) returns ptm and ptmo, and getPassThroughValue resolves one section from props.pt, in passthrough.ts (ADR-077). React has no automatic host lookup: the caller passes parent (ADR-079). The global and default pt sources, usePassThrough and pt.hooks are not implemented (ADR-080), so ptOptions has no visible effect yet.

## Public exports

@ultimate/react-core#useComponentBase
@ultimate/react-core#ClassValue
@ultimate/react-core#StyleModule
@ultimate/react-core#ComponentBaseOptions
@ultimate/react-core#createPassThrough
@ultimate/react-core#getPassThroughValue
@ultimate/react-core#PassThrough
@ultimate/react-core#PassThroughAttributes
@ultimate/react-core#PassThroughContext
@ultimate/react-core#PassThroughMetadata
@ultimate/react-core#PassThroughOptions

## Owned source and evidence

packages/react-core/src/base/index.ts
packages/react-core/src/base/component-base.ts
packages/react-core/src/base/passthrough.ts

```text
packages/react-core/src/base/component-base.ts: export function useComponentBase({
packages/react-core/src/base/component-base.ts: additionalPresetKeys?: readonly string[];
packages/react-core/src/base/index.ts: export { useComponentBase } from "./component-base";
packages/react-core/src/base/passthrough.ts: export function createPassThrough(
```

## Relationships

reactcore.styling
package.ultimate.uix-utils.classnames (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Component base hook is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react-core vitest run; docs-only changes skip product tests. Inventory tests run in a separate ci.yml step (node --test scripts/inventory/*.test.mjs). Workflow configuration only, not observed remote CI.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "behavior": "The @ultimate/react-core Vitest suite passed (22 test files, 123 tests). This is the aggregate result for the package.",
    "command": "pnpm --filter @ultimate/react-core exec vitest run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 22 passed (22)\nTests 123 passed (123)",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-core/product-run.json"
  }
]
```
