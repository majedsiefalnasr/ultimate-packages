# UMeterGroup

ID: react.meter-group

Framework: react; availability: public

## Authored interpretation

Displays meter segments and labels.

## Framework surface

UMeterGroup is forwardRef<HTMLDivElement>; props value=[], min=0, max=100, orientation, labelPosition (default end), labelOrientation (default horizontal), labelList, meter, start, end, unstyled, pt, ptOptions, className and native div attributes. UMeterItem has optional label, color, icon, meterTemplate and numeric value. role=meter; aria-valuenow is the raw sum. Every item renders a segment. componentName "metergroup" selects the Aura key metergroup. Exports meterGroupStyleModule, UMeterItemTemplateOptions, UMeterGroupContentOptions, UMeterGroupLabelListOptions, and UMeterGroupProps. Metadata: METER_GROUP_METADATA. Observation: contentOptions and labelListOptions pass totalValue as totalPercent (rather than percent(totalValue)), while meter templates receive percent(totalValue); per-item percentages divide by the running sum rather than totalValue.

## Public exports

@ultimate/react#UMeterGroup
@ultimate/react/meter-group#UMeterGroup
@ultimate/react#UMeterGroupProps
@ultimate/react/meter-group#UMeterGroupProps
@ultimate/react#UMeterItem
@ultimate/react/meter-group#UMeterItem
@ultimate/react#UMeterGroupContentOptions
@ultimate/react/meter-group#UMeterGroupContentOptions
@ultimate/react#UMeterGroupLabelListOptions
@ultimate/react/meter-group#UMeterGroupLabelListOptions
@ultimate/react#UMeterItemTemplateOptions
@ultimate/react/meter-group#UMeterItemTemplateOptions

## Owned source and evidence

packages/react/src/meter-group/index.ts
packages/react/src/meter-group/meter-group-style.ts
packages/react/src/meter-group/meter-group.tsx

```text
packages/react/src/meter-group/meter-group.tsx: UMeterGroup
packages/react/src/meter-group/index.ts: UMeterGroup
packages/react/src/meter-group/meter-group.spec.tsx: describe(
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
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
