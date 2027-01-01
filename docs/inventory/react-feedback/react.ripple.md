# URipple

ID: react.ripple

Framework: react; availability: public

## Authored interpretation

Adds a ripple ink effect to its parent element.

## Framework surface

URipple is a memo and forwardRef component; URippleProps className, pt, ptOptions; URippleRef props, getInk, getTarget; URipplePassThroughOptions root. Renders nothing unless UltimateConfig.ripple is true (off by default). Adds u-ripple to the parent and keeps it when the parent className changes, listens for pointerdown, clears on animationend or after 401ms. The style module exports rippleStyleModule. Its style module imports @ultimate/uix-styles/ripple. Metadata: RIPPLE_METADATA.

## Public exports

@ultimate/react#URipple
@ultimate/react/ripple#URipple
@ultimate/react#URippleProps
@ultimate/react/ripple#URippleProps
@ultimate/react#URippleRef
@ultimate/react/ripple#URippleRef
@ultimate/react#URipplePassThroughOptions
@ultimate/react/ripple#URipplePassThroughOptions

## Owned source and evidence

packages/react/src/ripple/index.ts
packages/react/src/ripple/ripple-style.ts
packages/react/src/ripple/ripple.tsx

```text
packages/react/src/ripple/ripple.tsx: export const URipple
packages/react/src/ripple/index.ts: URipple
packages/react/src/ripple/ripple.spec.tsx: describe(
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.ripple (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implements the described surface."
  }
]
```
