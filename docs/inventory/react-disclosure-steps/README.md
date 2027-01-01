# React compound disclosure and step navigation inventory (#129)

## Read and maintain

Start with the [generated index](index.md) and [scoped reconciliation](validation.md). Four family records (accordion, tabs, stepper, steps) account for all 28 scoped files: 15 owned implementation, barrel and style files; 13 supporting specs, stories and generated API pages explicitly excluded with reasons. The 15 owned files expose 40 public exports. A family folder is not treated as a component count; tabs owns two public components (UTabView, UTabMenu) plus the UTabPanel composition marker.

Authored input: `scripts/inventory/react-disclosure-steps.json`. The existing pilot schema, generator and coverage/reference checks are reused unchanged. Edit authored input, not generated detail pages. Root and secondary entries expose the same named barrel surface; root links are verified against direct root-barrel anchors. Declared dist exports do not prove npm publication or built artifact availability. No pilot record covers these families, so no duplicate pilot identity was introduced.

UAccordionPanel, UAccordionTabEvent, UTabPanelProps, UStepperPanelProps, UStepperPanelRenderProps and UStepperPanelHeaderTemplateProps are public types. UTabPanel and UStepperPanel are public marker components that render nothing; their props are read by the parent. AccordionClassesParams and the four `*StyleModule` constants are source-only, not barrel exports. UMenuItem is reused through type-only imports from `../menu` (UTabMenu, USteps) without composing UMenu. No separate base classes, factories, hooks, directives or provider/context sources exist in these roots.

Foundation links follow actual imports: react-core base/styling for all four. Aura preset registration (accordion, stepper, steps, tabs) is recorded separately from rendered theme behavior. Every family here has a component-metadata record, and each record links it. Stepper and Steps import `@ultimate/uix-styles/stepper` and `@ultimate/uix-styles/steps`; Accordion and Tabs keep local stylesheets. Prime mentions are source-comment provenance only; this inventory makes no parity or gap judgment.

## Executed inventory verification

Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`. Product sources were not changed. Commands use Node v24.15.0 and pnpm.

- `node --test scripts/inventory/react-disclosure-steps.test.mjs` checks every scoped file, declarations, public entries, source anchors, composition interpretation, local aliases, invalid deferrals, dangling references and deterministic generation.
- `node scripts/inventory/pilot.mjs --root . --input scripts/inventory/react-disclosure-steps.json --out docs/inventory/react-disclosure-steps` regenerates views without replacing authored input or this README.
- These checks validate the inventory, not React rendering. No TypeScript source was touched.

## Product execution and CI configuration

```sh
pnpm --filter @ultimate/react exec vitest run src/accordion/ src/tabs/ src/stepper/ src/steps/
```

[Recorded result](product-run.json) under Node v24.15.0 with the existing workspace dependencies and build output:

```text
Vitest: Test Files 5 passed (5)
Tests 102 passed (102)
```

These are local jsdom unit tests; browser rendering, visual appearance, packaging and remote CI remain unverified.

The existing `.github/workflows/ci.yml` Test step invokes root `pnpm run test`, recursively including React's `vitest run`. A separate `ci.yml` step runs `node --test scripts/inventory/*.test.mjs`; `test:scripts` covers provenance tests only. This is workflow configuration only; no successful remote CI run was observed.

## Source observations, not repaired

Accordion renders panel content only while active (unmounted otherwise), and controls value only when `value` is defined. UTabView is controlled only when `onTabChange` is supplied; closed tabs are hidden in internal state and not synced to props. Tab ink-bar classes (`tabViewInkbar`, `tabMenuInkbar`) exist in style but are never rendered. UTabMenu has no keyboard handler and ignores visible, separator and nested items. UStepper renders every panel's content (hidden when inactive) on each render, programmatic `activeStep` bypasses linear gating, and `renderSeparator` renders a separator span for every step except the last. USteps never fires `onSelect` or `command` while `readonly` (default true) or disabled; it renders string `item.icon` as a class name and other `item.icon` values as React nodes inside `.u-steps-item-icon`.
