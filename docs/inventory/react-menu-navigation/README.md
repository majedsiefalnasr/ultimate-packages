# React menu and command navigation inventory (#126)

## Read and maintain

Start with the [generated index](index.md) and [scoped reconciliation](validation.md). Nine family records account for all 60 scoped files: 32 owned implementation, barrel, model, composition and style files; 28 supporting specs, stories and API pages explicitly excluded with reasons. A family folder is not treated as a component count.

Authored input: `scripts/inventory/react-menu-navigation.json`. The existing pilot schema, generator and coverage/reference checks are reused unchanged. Edit authored input, not generated detail pages. Root and secondary entries expose the same named barrel surface; root links are verified against direct root-barrel anchors, not a new full-package resolver. Declared dist exports do not prove npm publication or built artifact availability. No pilot record covers these families, so no duplicate pilot identity was introduced. The #106 reconciled family identities are local aliases for #126, never same-ticket pending deferrals.

UMegaMenuItem and UMegaMenuGroup are public types. UMegaMenuColumnGroup, UMenubarSub, UPanelMenuList and UTieredMenuSub and their prop interfaces are source-only, not public barrel exports (unlike the Angular sibling). UMenuItem is public and reused through type-only imports without composing UMenu. USpeedDialDirection and USpeedDialType are public, not internal aliases. Breadcrumb also declares UBreadcrumbItem, UBreadcrumbHandle and UBreadcrumbTemplateOptions, which its public props and ref use but its barrel does not export. Local style modules belong to their family owners and are not package exports. No separate base classes, factories, exported hooks, directives or provider/context sources exist in these roots.

Foundation links follow actual imports: react-core base/styling for all; overlay, escape, zindex and hooks for Menu and ContextMenu; motion for Menu only; Breadcrumb uses react-core passthrough (base) and useMergeProps (hooks). Aura preset registration is recorded separately from rendered theme behavior: contextmenu, megamenu, panelmenu, tieredmenu and speeddial keys differ from hyphenated componentName values. Every family here has a component-metadata record, and each record links it. External foundation, theme and metadata identities remain pending under #149, #151 and #153. No direct UIX source dependency is invented from a matching family name. Prime source comments are provenance context only; this inventory makes no parity or gap judgment.

## Executed verification

Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`. The checkout was at `9829478e`, whose `packages/*/src` are identical to it. Product sources were not changed. Node v24.15.0, pnpm 9.6.0.

- Scoped inventory test: `node --test scripts/inventory/react-menu-navigation.test.mjs` passed (4 tests). It checks every scoped file, declarations, public entries, source anchors, composition interpretation, local aliases, invalid deferrals, dangling references, the recorded product run and deterministic generation.
- Scoped reconciliation/generation: `node scripts/inventory/pilot.mjs --root . --input scripts/inventory/react-menu-navigation.json --out docs/inventory/react-menu-navigation`.
- Product tests, recorded in [product-run.json](product-run.json):

```sh
NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/react exec vitest run src/menu/ src/context-menu/ src/breadcrumb/ src/mega-menu/ src/menubar/ src/panel-menu/ src/tiered-menu/ src/dock/ src/speed-dial/ --maxWorkers=1 --no-file-parallelism
```

10 test files and 142 tests passed. These are jsdom unit tests; workspace dependencies resolved through existing dist builds that were not rebuilt. Builds, typecheck, browser/visual tests and Storybook were not run.

The `.github/workflows/ci.yml` non-docs Test step invokes root `pnpm run test`, which includes React's `vitest run`, and its Inventory tests step runs `node --test scripts/inventory/*.test.mjs`. This is workflow configuration only; no remote run or branch protection was observed.

## Source observations, not repaired

Menu accepts but does not consume popupAlignment; popup CSS starts offscreen without target measurement. TieredMenu popup CSS also starts offscreen with no target positioning. ContextMenu schedules positioning in a microtask around deferred Portal mounting; no positioning success is inferred. Breadcrumb marks any matching link current, including the home link, while its source comment speaks of the last item and home; three of its public types are missing from the barrel. PanelMenu's root list uses a class whose local CSS is display:none; its expanded-parent selector only reveals child lists. SpeedDial emits a hidden class while CSS expects a data attribute, supplies no open/closed transform or opacity rule, and sets no item position for the circle-type offsets; semi- and quarter-circle offsets cover only some directions and divide by zero for a single item. Dock's disabled CSS selectors expect a list-item attribute the renderer does not emit. Generated API pages disagree with source in places: ContextMenu lists the required model prop as optional, Breadcrumb types model and home as UMenuItem and omits the ref handle, and Menu describes roving-tabindex navigation where React Menu uses aria-activedescendant. These are source observations, not executed defect/visual assertions. The generated family pages retain actual contracts and limitations rather than copying Angular facts or upstream comments as behavior.
