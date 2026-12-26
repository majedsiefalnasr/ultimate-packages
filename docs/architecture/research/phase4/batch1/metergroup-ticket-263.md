# MeterGroup — ticket #263 current-source verification

This ticket-specific record supplements the frozen Phase 4 report at `metergroup.md`. The frozen report remains unchanged. Classifications below describe the source and Playwright Chromium measurements after ticket #263.

## Current classifications

| Framework | Row                                        | Current classification                  | Evidence                                                                                                                                                                                                    |
| --------- | ------------------------------------------ | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Angular   | 5 — Vertical bar layout and ordering (U1)  | **complete (resolved from unresolved)** | Column ordering and fixed-host geometry match PrimeNG 21.1.9. Without a host height Ultimate NG now fixes the host height after the first render (`afterNextRender`), as PrimeNG does in `onAfterViewInit`. |
| Angular   | 6 — Legend position start/end              | **complete**                            | `labelPosition` input (`"start" \| "end"`, default `"end"`); Chromium verifies `labelList` renders at y=16 above `meters` at y=50, matching PrimeNG.                                                        |
| Angular   | 7 — Independent legend orientation         | **complete**                            | `labelOrientation` input (`"horizontal" \| "vertical"`, default `"horizontal"`); Chromium verifies horizontal bar with vertical legend and vertical bar with horizontal legend, matching PrimeNG.           |
| Angular   | 9 — Replace legend with template           | **complete**                            | `#label` `TemplateRef` replaces default `<ol>`. Covered by `meter-group-gaps.spec.ts`.                                                                                                                      |
| Angular   | 10 — Global meter template                 | **complete**                            | `#meter` `TemplateRef` receives item, index, orientation, size, totalPercent and class context.                                                                                                             |
| Angular   | 12 — Legend-icon override template         | **complete**                            | `#icon` `TemplateRef` overrides icon/marker inside the default legend.                                                                                                                                      |
| Angular   | 13 — Start content                         | **complete**                            | `#start` `TemplateRef` receives value, totalPercent, percentages (cumulative raw sums, as Prime) and cumulativePercentages.                                                                                 |
| Angular   | 14 — End content                           | **complete**                            | `#end` `TemplateRef` receives value, totalPercent, percentages (cumulative raw sums, as Prime) and cumulativePercentages.                                                                                   |
| Angular   | 15 — Root id/style/ARIA/native attrs       | **complete**                            | `role="meter"` and range ARIA attributes moved onto the host element (`<u-meter-group>`); consumer `id`, `style` and `aria-label` reach the meter element directly.                                         |
| Angular   | 17 — `pt`                                  | **complete**                            | Host binds `ptms(["host", "root"])` via `UBind`; inner parts bind `ptm(...)`.                                                                                                                               |
| Angular   | 18 — `unstyled`                            | **complete**                            | Inherited from `UBaseComponent` (ADR-085); `labelIconClass` filters `undefined` so no `"undefined"` class is emitted.                                                                                       |
| Angular   | 19 — Per-instance `dt`                     | **complete**                            | Inherited from `UBaseComponent` (ADR-085); `pc*` attribute selector applied when `dt` is set.                                                                                                               |
| Angular   | 22 — `ptOptions`                           | **partial**                             | Inherited from `UBaseComponent` (ADR-077); kept partial per ADR-080 until a global `pt` source exists.                                                                                                      |
| React     | 3 — `role=meter`, range attrs, total value | **complete**                            | `aria-valuenow` now reports the raw sum (`totalValue`), matching pinned PrimeReact.                                                                                                                         |
| React     | 5 — Vertical bar layout and ordering       | **complete**                            | Switched from `flex-direction: column-reverse` to `column` (fixed 12rem wrapper: segment 0 at y=16 h=48, segment 1 at y=64 h=28.8). Without explicit host height, `meters` collapses to 8×0 like NG/Vue.    |
| React     | 6 — Legend position start/end              | **complete**                            | `labelPosition` prop; Chromium matches PrimeNG (`list` y=16, `meters` y=50).                                                                                                                                |
| React     | 7 — Independent legend orientation         | **complete**                            | `labelOrientation` prop; Chromium matches PrimeNG in both combinations.                                                                                                                                     |
| React     | 9 — Replace legend with render prop        | **complete**                            | `labelList` node/render prop replaces default `<ol>`.                                                                                                                                                       |
| React     | 10 — Global meter render prop              | **complete**                            | `meter` render prop receives item template options.                                                                                                                                                         |
| React     | 11 — Per-item `meterTemplate`              | **complete**                            | `item.meterTemplate` takes precedence over global `meter`.                                                                                                                                                  |
| React     | 13 — Start content                         | **complete**                            | `start` node/render prop receives values, totalPercent, totalValue, percentages and cumulativePercentages. The pinned PrimeReact context fields are preserved.                                              |
| React     | 14 — End content                           | **complete**                            | `end` node/render prop receives totals and cumulativePercentages.                                                                                                                                           |
| React     | 15 — Root id/style/ARIA/native attrs       | **complete**                            | `...rest` props forwarded via `mergeProps` to the root `role="meter"` element.                                                                                                                              |
| React     | 16 — Aura tokens & registration key        | **complete**                            | Registered as `"metergroup"` and consumes `dt('metergroup.*')` tokens (ADR-067).                                                                                                                            |
| React     | 17 — `pt`                                  | **complete**                            | `createPassThrough("metergroup", ...)` wired via `mergeProps` to root and inner parts.                                                                                                                      |
| React     | 18 — `unstyled`                            | **complete**                            | `unstyled` forwarded to `useComponentBase` (ADR-085).                                                                                                                                                       |
| React     | 21 — Zero/negative value segments          | **complete**                            | Renders every item in `value`, matching pinned PrimeReact.                                                                                                                                                  |
| React     | 22 — `ptOptions`                           | **partial**                             | Passed to `createPassThrough` (ADR-077); kept partial per ADR-080 until a global `pt` source exists.                                                                                                        |
| Vue       | 2 — Min/max & clamped sizing               | **complete**                            | Retains fractional precision for segment width/height while rounding legend text.                                                                                                                           |
| Vue       | 6 — Legend position start/end              | **complete**                            | `labelPosition` prop; Chromium matches PrimeNG (`list` y=16, `meters` y=50).                                                                                                                                |
| Vue       | 7 — Independent legend orientation         | **complete**                            | `labelOrientation` prop; Chromium matches PrimeNG in both combinations.                                                                                                                                     |
| Vue       | 9 — Replace legend with slot               | **complete**                            | `label` slot replaces default `<ol>`.                                                                                                                                                                       |
| Vue       | 10 — Global meter slot                     | **complete**                            | `meter` slot receives item context.                                                                                                                                                                         |
| Vue       | 13 — Start content                         | **complete**                            | `start` slot receives value, totalPercent, percentages (cumulative raw sums, as Prime) and cumulativePercentages.                                                                                           |
| Vue       | 14 — End content                           | **complete**                            | `end` slot receives value, totalPercent, percentages (cumulative raw sums, as Prime) and cumulativePercentages.                                                                                             |
| Vue       | 15 — Root id/style/ARIA/native attrs       | **complete**                            | `ptmi('root')` bound on the root `role="meter"` element with `inheritAttrs: false`.                                                                                                                         |
| Vue       | 17 — `pt`                                  | **complete**                            | `ptmi('root')` and `ptm(...)` bound on root and inner parts.                                                                                                                                                |
| Vue       | 18 — `unstyled`                            | **complete**                            | Inherited from `createBaseComponent` (ADR-085).                                                                                                                                                             |
| Vue       | 19 — Per-instance `dt`                     | **complete**                            | Inherited from `createBaseComponent` (ADR-085); `pc*` attribute selector applied when `dt` is set.                                                                                                          |
| Vue       | 21 — Zero/negative/tiny value presence     | **complete**                            | Filters segments by `roundedPercent(item.value) > 0`, matching pinned PrimeVue runtime.                                                                                                                     |
| Vue       | 22 — `ptOptions`                           | **partial**                             | Inherited from `createBaseComponent` (ADR-077); kept partial per ADR-080 until a global `pt` source exists.                                                                                                 |

## Browser measurements (Playwright Chromium, 1280×720)

Items: `[{ label: "Apps", value: 25, color: "#3b82f6" }, { label: "Photos", value: 15, color: "#22c55e" }]`.

### Row 5 — Vertical bar geometry (U1)

| Target         | Host height                                           | `root` (`flex-direction`) | `meters` (`flex-direction`) | Segment 0             | Segment 1               |
| -------------- | ----------------------------------------------------- | ------------------------- | --------------------------- | --------------------- | ----------------------- |
| PrimeNG 21.1.9 | none (inline `height: 18px` set by `onAfterViewInit`) | 16,16 `1248×18` (`row`)   | 16,16 `8×18` (`column`)     | 16,16 `8×4.5` (`25%`) | 16,20.5 `8×2.7` (`15%`) |
| Ultimate NG    | none (inline `height: 18px` set by `afterNextRender`) | 16,16 `1248×18` (`row`)   | 16,16 `8×18` (`column`)     | 16,16 `8×4.5` (`25%`) | 16,20.5 `8×2.7` (`15%`) |
| Ultimate React | none                                                  | 16,16 `1248×18` (`row`)   | 16,16 `8×0` (`column`)      | 16,16 `8×0` (`25%`)   | 16,16 `8×0` (`15%`)     |
| Ultimate Vue   | none                                                  | 16,16 `1248×18` (`row`)   | 16,16 `8×0` (`column`)      | 16,16 `8×0` (`25%`)   | 16,16 `8×0` (`15%`)     |
| PrimeNG 21.1.9 | `12rem` (`192px`) flex parent                         | 16,16 `237.3×192` (`row`) | 16,16 `8×192` (`column`)    | 16,16 `8×48` (`25%`)  | 16,64 `8×28.8` (`15%`)  |
| Ultimate NG    | `12rem` (`192px`) flex parent                         | 16,16 `237.3×192` (`row`) | 16,16 `8×192` (`column`)    | 16,16 `8×48` (`25%`)  | 16,64 `8×28.8` (`15%`)  |
| Ultimate React | `12rem` (`192px`) flex parent                         | 16,16 `237.3×192` (`row`) | 16,16 `8×192` (`column`)    | 16,16 `8×48` (`25%`)  | 16,64 `8×28.8` (`15%`)  |
| Ultimate Vue   | `12rem` (`192px`) flex parent                         | 16,16 `237.3×192` (`row`) | 16,16 `8×192` (`column`)    | 16,16 `8×48` (`25%`)  | 16,64 `8×28.8` (`15%`)  |

### Row 6 — `labelPosition="start"`

All four targets (`PrimeNG`, `NG`, `React`, `Vue`) measured identically:
`root(column): 16,16 1248×42`; `list(row): 16,16 1248×18`; `meters(row): 16,50 1248×8`; segments: `[16,50 312×8 | 328,50 187.2×8]`.

### Row 7 — `labelOrientation="vertical"` with horizontal bar

All four targets (`PrimeNG`, `NG`, `React`, `Vue`) measured identically:
`root(column): 16,16 1248×68`; `meters(row): 16,16 1248×8`; segments: `[16,16 312×8 | 328,16 187.2×8]`; `list(column): 16,40 1248×44`; labels: `[16,40 1248×18 | 16,66 1248×18]`.

In the fixed-height vertical-bar case above, `list(row)` remains horizontal (`[40,16 93.8×18 | 149.8,16 103.6×18]`) while `meters(column)` is vertical, confirming independence in both directions.

Ultimate React and Vue keep the collapsed `8×0` meters without a host height: the
frozen report attributes the height stabilization to PrimeNG only, and pinned
PrimeVue source has none. PrimeVue and PrimeReact were not measured in a browser.

## Template and pass-through reconciliation

PrimeReact 10.9.9 passes `start`/`end` templates `{ values, totalPercent, percentages }`,
where `totalPercent` is the raw sum and `percentages[i]` is
`round(value_i / runningSum_i * 100)`. Ultimate React now matches those fields and
also exposes `totalValue` and `cumulativePercentages`. The meter render function
receives the item fields, `index`, and `percentage`, plus the merged meter
attributes as a second argument. React PT uses the pinned family-specific part
names (`metercontainer`, `labellist`, `labellistitem`, `label`, `labellisttype`,
`labelicon`, `meter`, `root`). Angular exposes the icon template's `icon` field;
Vue passes rounded slot sizes while preserving fractional default segment sizing,
and supplies item/index context to meter PT callbacks.
