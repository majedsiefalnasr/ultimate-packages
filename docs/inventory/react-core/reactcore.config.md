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
  }
]
```
