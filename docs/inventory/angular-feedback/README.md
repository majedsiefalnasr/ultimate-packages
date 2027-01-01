# Angular feedback and interaction utilities inventory (#140)

This bounded inventory covers progress-bar, progress-spinner, meter-group, skeleton, terminal, inplace, scroll-top, ripple, autofocus, fluid, key-filter, style-class and animate-on-scroll at source revision `f3918c3b79710309009e0d41bd13a1939765031d`. It records current source and executed evidence for spec #98; it does not repair product behavior or assign Prime parity judgments.

Start with the [generated index](index.md), [scoped validation](validation.md) and [captured product run](product-run.json). The authored source is `scripts/inventory/angular-feedback.json`; the shared generator and schema are unchanged. Regenerate only this scope:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/angular-feedback.json --out docs/inventory/angular-feedback
```

## Accounting and availability

Thirteen family records own 33 source files: 13 implementations, 13 named barrels and seven local style modules. Twenty-six spec/story files have explicit supporting-file exclusions, reconciling all 59 discovered files without equating folders with components. `UMeterItem`, `UInplaceContentContext` and `UKeyFilterPattern` are public type members attributed to their owning record. `TerminalCommand`, `DEFAULT_MASKS`, class maps, CSS strings, observer/listener state and other local helpers remain owned implementation details. There are no additional scoped public factories or independently exported composition components. Inplace composition uses projected `[displayContent]` and a `#content` template with `closeCallback`, rather than separate marker components.

There are 31 entry-qualified exports: 16 through `@ultimate/ng`, plus 15 through 12 secondary entries. `UScrollTop` is root-only: the root barrel reexports its local barrel, while the manifest has no `./scroll-top` entry. The mapped named barrels, root reexports and manifest entries are checked independently. Styles are source-only exports, not public barrel exports. The pilot has only a pending ripple relationship, so there is no scoped pilot record to duplicate or replace.

Eight components, including Fluid, extend `UBaseComponent`, inheriting `dt`, `unstyled`, `pt` and `ptOptions`. Six use base initialization and Aura keys `progressbar`, `progressspinner`, `metergroup`, `skeleton`, `terminal` and `inplace`. ScrollTop overrides `ngOnInit` without calling its base, but the base constructor effect still registers styles; its `scroll-top` name has no Aura key. The progress-bar, progress-spinner, skeleton, terminal, inplace and ripple styles import `@ultimate/uix-styles`. Fluid and the five behavior directives have no base style adapter or dedicated Aura key. Every family here has a component-metadata record, and each record links it. These links are source observations, not runtime or styling guarantees.

Reconciled pending relationships identify basecomponent/config/base-input/terminal-service (#148), DOM/ZIndex utilities (#144), theme presets (#151) and Button (#107). Their source relationship is described here; their owning tickets remain outside this change. Fluid provides `U_FLUID_ANCESTOR` for participating controls. Terminal delegates command/response communication to `UTerminalService`; that service is not counted again as a scoped component.

## Executed checks and limits

Node 24.15.0 ran `pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false` at the source revision above against already-built workspace package dist. Exit 0; 107 files and 1670 tests passed. NG8113, NG8102 and NG0912 warnings were printed. See [captured run](product-run.json). Only spec assertions are verified. No browser, visual, publication or remote CI run. CI conditionally runs root `pnpm run test` and runs `node --test scripts/inventory/*.test.mjs`; configuration evidence only.

## Source observations retained without product repair

KeyFilter's `validateOnly` bypasses keypress blocking but not paste filtering and reports a `validatePattern` form-validation error. AutoFocus defers work without cancelling its timer on destruction; AnimateOnScroll cancels deferred observer setup via DestroyRef. StyleClass caches its resolved target and does not invoke its stored enter/leave animation-listener cleanup functions during destroy.

AnimateOnScroll defaults to 0.5 only for NaN; a supplied zero is preserved. Its first intersecting callback may enter without a positive top; subsequent entry/exit callbacks and reset logic check `boundingClientRect.top > 0`. Ripple is gated by `UltimateConfig.ripple()`, uses the shared ripple stylesheet and computes ink position from pointer coordinates relative to the host offset. These are source observations with narrower unit-test evidence, not unobserved visual failure claims.

Inplace uses a linked active signal synchronized on input change; `preventClick` gates click/callback paths while Enter can activate. ScrollTop starts hidden and checks its threshold after scroll events rather than during initialization. ProgressSpinner CSS requests both `progressspinner.colorOne` and dotted color tokens. MeterGroup normalizes the sum of item values for `aria-valuenow` while retaining raw min/max attributes. The detailed records cite the owning sources so these limits remain inspectable.
