# Vue menu and command navigation — issue #127

Implements [#127](https://github.com/majedsiefalnasr/ultimate-packages/issues/127)
under #98 using actual Vue source, not inferred Angular or React contracts.
Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`.
Start with the [generated index](index.md) and [validation](validation.md).

## Authorship and bounded accounting

Edit `scripts/inventory/vue-menu-navigation.json`, not generated detail pages. The existing
pilot schema/generator is reused unchanged. Nine families delimit scope, not component
counts: menu, context-menu, breadcrumb, mega-menu, menubar, panel-menu, tiered-menu, dock
and speed-dial. The 69 scoped files are partitioned into 41 owned runtime/barrel/base/style
files and 28 explicitly excluded supporting specs, stories and API pages. All 42
entry-qualified exports reconcile (21 symbols exposed through root and secondary entries).
Four composition components are public: UMegaMenuColumnGroup, UMenubarSub, UPanelMenuList
and UTieredMenuSub. UMenuitem is source-only. createBaseContextMenu is source-only; the
other eight base factories are public. All seven style parameter interfaces and all nine
style modules are attributed to their family but not package-barrel exported. There are
no owned composables, install plugins or independent exported model types in these roots.

The root exports, manifest secondary entries and tsup inputs are checked independently.
Reconciled `package.ultimate.vue.<family>` identities alias local records; none are deferred
to this ticket. Foundation dependencies remain pending under #150, themes #151, metadata
#153, ripple #142, DOM utilities #143, escape utilities #144 and shared menu CSS #146.
Every family here has a component-metadata record, and each record links it. Menu's Vue event model is selective (focus/blur
are not modeled). All nine Aura registry keys exist; hyphens are removed for multiword
keys. Base/style registration provides the indirect theme dependency. Other source imports
are linked only where used; no invented UButton, router, focus trap or motion dependencies
are attached to families that do not import them. Shared exports tests, Aura styling tests,
menu e2e/snapshots and foundation implementations outside the roots are not owned here.
Prime mentions in existing source comments are provenance references, not parity judgments.

## Executed checks and reproducibility

The bounded local product run at the source revision above used Node 24.15.0 and Vitest 2.1.9. Nine spec files and 150 tests passed.

```sh
NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/menu/menu.spec.ts src/context-menu/context-menu.spec.ts src/breadcrumb/breadcrumb.spec.ts src/mega-menu/mega-menu.spec.ts src/menubar/menubar.spec.ts src/panel-menu/panel-menu.spec.ts src/tiered-menu/tiered-menu.spec.ts src/dock/dock.spec.ts src/speed-dial/speed-dial.spec.ts --maxWorkers=1 --no-file-parallelism
```

See [product-run.json](product-run.json). A single local run on Node 24.15.0 with the repository default Vitest config and Vitest 2.1.9; existing workspace package dist outputs (newer than every non-spec source file) were used, not rebuilt for this run. jsdom emitted navigation-not-implemented messages during context-menu and breadcrumb tests. CSS processing, visuals and browser layout are not verified; not a remote CI run. The conditional non-docs CI Test step runs root `pnpm run test`, which invokes the Vue product suite. The scoped inventory Node tests run in the separate CI step 'Inventory tests' (node --test scripts/inventory/\*.test.mjs, if !cancelled()), not through test:scripts. Branch protection and publication were not exercised.

The regression suite checks independent tracked-file and public-entry coverage, TypeScript declarations and SFC names, Vue-specific surface interpretations, missing ownership/invented export/dangling reference/local-deferral mutations, authored preservation and byte-exact generated views. Anchor checks prove presence only.

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/vue-menu-navigation.json --out docs/inventory/vue-menu-navigation
node --test scripts/inventory/vue-menu-navigation.test.mjs
```

## Source observations

Menu/context-menu are flat; tiered-menu/menubar recurse; mega-menu has columns/groups; panel-menu holds a position-derived expansion Set. Context-menu supplies a trigger slot; Breadcrumb supplies separator, item and itemicon slots and forwards root and part passthrough attributes. Other templates have fixed markup. Menu uses local Escape, context-menu shared Escape/display-order, and tiered-menu/speed-dial document listeners. Tiered popup CSS starts offscreen without target-coordinate alignment. Speed-dial's external visible watcher does not invoke its show/hide listener lifecycle, and one-item arc geometry divides by zero. Menu's keyboard item filter can select invisible or nested entries. The nested menu first-focus selectors can target disabled anchors or miss leading separators. These observations are from source inspection; browser behavior was not exercised.
