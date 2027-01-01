# Global UltimateConfig (ripple)

ID: vuecore.config

Framework: vue; availability: public

## Authored interpretation

Minimal global configuration carrying the ripple flag, off by default as in Prime (#267).

## Framework surface

UltimateConfig { ripple: boolean }; ultimateConfig is a reactive singleton with ripple false; setUltimateRipple(enabled) updates it.

## Public exports

@ultimate/vue-core#UltimateConfig
@ultimate/vue-core#setUltimateRipple
@ultimate/vue-core#ultimateConfig

## Owned source and evidence

packages/vue-core/src/config/index.ts
packages/vue-core/src/config/ultimate-config.ts

```text
packages/vue-core/src/config/ultimate-config.ts: export const ultimateConfig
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
    "behavior": "The Vue core package unit tests passed on the local host.",
    "command": "pnpm --filter @ultimate/vue-core exec vitest run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "26 test files passed; 163 tests passed.",
    "limitations": "Vitest/jsdom execution only; jsdom logged CSS stylesheet parse warnings. No browser or installed-package verification.",
    "run": "docs/inventory/vue-core/product-run.json"
  },
  {
    "state": "verified",
    "behavior": "Vue core package typecheck passed on the local host.",
    "command": "pnpm --filter @ultimate/vue-core typecheck",
    "output": "vue-tsc --noEmit; exit code 0.",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "limitations": "Package typecheck only.",
    "run": "docs/inventory/vue-core/typecheck-run.json"
  }
]
```
