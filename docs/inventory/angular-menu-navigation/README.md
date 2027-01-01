# Angular menu and command navigation inventory (#125)

## Read and maintain

Start with the [generated index](index.md) and [scoped reconciliation](validation.md). Nine family records own their implementation, public composition members, model types, source-only helpers and local style adapters. Ownership does not imply that a composition member is private: UMegaMenuColumnGroup, UMenubarSub, UPanelMenuList and UTieredMenuSub are public barrel exports. UMegaMenuItem is public; UMegaMenuGroup is source-exported but not re-exported. Style parameter types and isCurrentBreadcrumbItem remain source-only. SpeedDialDirection and SpeedDialType are non-exported aliases owned by SpeedDial.

Authored input: `scripts/inventory/angular-menu-navigation.json`. Schema and generator are the existing pilot implementation. Edit authored input, not generated detail pages. The generator discovers all files under the nine declared roots and reconciles selected root/subpath exports. Root links are supported by direct root-barrel anchors; this is not a new full-package resolver. Menu has a root export; the other scoped families also have manifest subpaths. No existing pilot record covers these families, so no duplicate pilot identity was introduced. Package identities are aliased locally for #125; genuinely external identities remain pending with their owning ticket.

The descriptions report inspected source, not Prime parity or a product defect audit. For example, TieredMenu's off-screen popup CSS is recorded as a source observation, not a browser result; Breadcrumb's standalone source helper is distinguished from its component-local comparison. Every family here has a component-metadata record, and each record links it. Theme relations cite the actual Aura preset registration, not rendered styling success.

## Verification at the current revision

Source revision: `f3918c3b79710309009e0d41bd13a1939765031d`. The nine records were re-read against their owned source (#327); source comments were not reviewed. Product sources were not changed. Source observations in the records are not browser-verified.

Angular product specs, builds and Storybook were not run for this scope at this revision; each record lists its product command as `not-run`. The scoped inventory test `node --test scripts/inventory/angular-menu-navigation.test.mjs` checks dispositions, exports, authored declarations and generated views; it is not a product test.

The `.github/workflows/ci.yml` Test step runs root `pnpm run test`, which includes Angular testing. A separate Inventory tests step, added in commit 66ad1251 after this source revision, runs `scripts/inventory/*.test.mjs`. This is configuration evidence only; no remote run was observed.
