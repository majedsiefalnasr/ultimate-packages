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
  }
]
```
