# USkeleton

ID: react.skeleton

Framework: react; availability: public

## Authored interpretation

Displays a loading placeholder.

## Framework surface

USkeleton is forwardRef<HTMLDivElement>; USkeletonProps shape="rectangle" or "circle", animation="wave" or "none", borderRadius, size, width="100%", height="1rem", className, unstyled, pt, ptOptions; remaining div attributes reach the root. A truthy size overrides width and height; root is aria-hidden. skeletonStyleModule is source-only. Styled using useComponentBase with css from @ultimate/uix-styles/skeleton and Aura skeleton tokens; there is no per-instance dt. Metadata: SKELETON_METADATA.

## Public exports

@ultimate/react#USkeleton
@ultimate/react/skeleton#USkeleton
@ultimate/react#USkeletonProps
@ultimate/react/skeleton#USkeletonProps

## Owned source and evidence

packages/react/src/skeleton/index.ts
packages/react/src/skeleton/skeleton-style.ts
packages/react/src/skeleton/skeleton.tsx

```text
packages/react/src/skeleton/skeleton.tsx: USkeleton
packages/react/src/skeleton/index.ts: USkeleton
packages/react/src/skeleton/skeleton.spec.tsx: describe(
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.skeleton (pending cross-batch)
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
