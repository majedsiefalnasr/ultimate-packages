# Global UltimateConfig (ripple)

ID: reactcore.config

Framework: react; availability: public

## Authored interpretation

Minimal global configuration carrying the ripple flag, off by default as in Prime (#267).

## Framework surface

UltimateConfig { ripple: boolean }; UltimateConfigProvider takes value (partial config) and children; UltimateConfigProviderProps is its props type; useUltimateConfig returns the context value, ripple false without a provider.

## Public exports

@ultimate/react-core#UltimateConfig
@ultimate/react-core#UltimateConfigProvider
@ultimate/react-core#UltimateConfigProviderProps
@ultimate/react-core#useUltimateConfig

## Owned source and evidence

packages/react-core/src/config/index.ts
packages/react-core/src/config/ultimate-config.tsx

```text
packages/react-core/src/config/ultimate-config.tsx: export function UltimateConfigProvider(
```

## Relationships

None recorded.

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source declares the global ripple flag with a default of false."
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
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react-core vitest run. Inventory tests run in a separate ci.yml step (node --test scripts/inventory/*.test.mjs). Workflow configuration only, not observed remote CI.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); no remote CI observed."
  }
]
```
