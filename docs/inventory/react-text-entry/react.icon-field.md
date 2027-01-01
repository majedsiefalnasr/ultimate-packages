# React UIconField and UInputIcon

ID: react.icon-field

Framework: react; availability: public

## Authored interpretation

Layout wrapper placing an icon beside an input, plus the UInputIcon span.

## Framework surface

UIconField, UInputIcon, UIconFieldProps{iconPosition:left|right (default left, where PrimeReact defaults to right; ADR-091), unstyled, pt, ptOptions, className, children and the remaining div attributes} and UInputIconProps{unstyled, pt, ptOptions, className, children and the remaining span attributes}. UIconField is forwardRef<HTMLDivElement>; UInputIcon is forwardRef<HTMLSpanElement> and renders aria-hidden="true" by default, merged first so an aria-hidden prop or a pt entry replaces it. Both merge their own class, the remaining props and ptm('root') through createPassThrough and useMergeProps. iconPosition only toggles the root class u-icon-field-left or u-icon-field-right; the CSS positions icons through :first-child/:last-child. The shared CSS is the @ultimate/uix-styles/iconfield module, keyed on u-inputtext and p-inputwrapper, so it reads the Aura iconfield tokens. iconFieldStyleModule and inputIconStyleModule (root u-input-icon, empty CSS) are separate registrations; componentNames are iconfield and inputicon, and the Aura registry has iconfield but no inputicon key. Exports from @ultimate/react and @ultimate/react/icon-field. useComponentBase from @ultimate/react-core owns cx class resolution and delegates style registration to useComponentStyle; those hooks are external foundation records, not duplicated here. The manifest advertises dist entry/type paths; this does not prove a built or published package. Metadata: ICON_FIELD_METADATA.

## Public exports

@ultimate/react#UIconField
@ultimate/react/icon-field#UIconField
@ultimate/react#UInputIcon
@ultimate/react/icon-field#UInputIcon
@ultimate/react#UIconFieldProps
@ultimate/react/icon-field#UIconFieldProps
@ultimate/react#UInputIconProps
@ultimate/react/icon-field#UInputIconProps

## Owned source and evidence

packages/react/src/icon-field/index.ts
packages/react/src/icon-field/icon-field.tsx
packages/react/src/icon-field/icon-field-style.ts

```text
packages/react/src/icon-field/icon-field.tsx: export interface UIconFieldProps
packages/react/src/icon-field/icon-field-style.ts: export const iconFieldStyleModule
packages/react/src/icon-field/icon-field-style.ts: export const inputIconStyleModule
packages/react/src/index.ts: export * from "./icon-field";
packages/react/package.json: "./icon-field": {
```

## Relationships

package.ultimate.react.icon-field → [react.icon-field](react.icon-field.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.iconfield (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, declared props and local style module exist in source with a colocated spec; source inspection is not a passing test."
  },
  {
    "state": "not-run",
    "behavior": "Bounded React product spec for the text-entry families was not executed for this inventory.",
    "command": "pnpm --filter @ultimate/react exec vitest run src/input-text/ src/input-textarea/ src/input-mask/ src/input-otp/ src/password/ src/float-label/ src/icon-field/ src/input-chips/ src/mention/ src/input-group/",
    "outcome": "not-run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "limitations": "Not run during this source re-read, which checked records against source and ran only the scoped inventory tests; presence of spec files is not pass evidence."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/react test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. Scoped inventory Node tests are not in test:scripts (provenance-only glob); a separate CI step, Inventory tests, runs node --test scripts/inventory/*.test.mjs.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
