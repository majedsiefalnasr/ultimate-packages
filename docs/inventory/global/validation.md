# Global inventory validation

Owner review: required. Generated from authored inputs; edit those inputs, not this file. A passing reconciliation means every discovered identity and reference resolves to authored inventory evidence. It does not assert a defect-free product, and closure requires owner review.

Coverage input: scripts/inventory/package-coverage.json; revision f3918c3b79710309009e0d41bd13a1939765031d

Scoped batch validation: run

Batch inputs:
- scripts/inventory/ai.json: ticket #156; scope ai-156; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/angular-actions.json: ticket #107; scope angular-actions; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/angular-choice-range.json: ticket #113; scope angular-choice-range; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/angular-collection-presentation.json: ticket #134; scope angular-collection-presentation; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/angular-core.json: ticket #148; scope angular-core-148; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/angular-disclosure-steps.json: ticket #128; scope angular-disclosure-steps; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/angular-feedback.json: ticket #140; scope angular-feedback; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/angular-media-containers.json: ticket #137; scope angular-media-containers; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/angular-menu-navigation.json: ticket #125; scope angular-menu-navigation; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/angular-numeric-date-color-file.json: ticket #119; scope angular-numeric-date-color-file; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/angular-option-selection.json: ticket #116; scope angular-option-selection; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/angular-overlays-notifications.json: ticket #122; scope angular-overlays-notifications; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/angular-table-viewport.json: ticket #131; scope angular-table-viewport; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/angular-text-entry.json: ticket #110; scope angular-text-entry; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/cli.json: ticket #154; scope cli-154; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/component-schema.json: ticket #152; scope component-schema-152; revision 0fa34369fc5b6f0a424f932d91ef6b560a294236
- scripts/inventory/data-motion-primitives.json: ticket #147; scope data-motion-primitives-147; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/mcp.json: ticket #155; scope mcp-155; revision 642e7e27996c29dc6cca009f93a84e76ee74c9b8
- scripts/inventory/metadata-registry.json: ticket #153; scope metadata-registry-153; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/react-actions.json: ticket #108; scope react-actions; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/react-choice-range.json: ticket #114; scope react-choice-range; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/react-collection-presentation.json: ticket #135; scope react-collection-presentation; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/react-core.json: ticket #149; scope react-core-149; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/react-disclosure-steps.json: ticket #129; scope react-disclosure-steps; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/react-feedback.json: ticket #141; scope react-feedback; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/react-media-containers.json: ticket #138; scope react-media-containers; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/react-menu-navigation.json: ticket #126; scope react-menu-navigation; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/react-numeric-date-color-file.json: ticket #120; scope react-numeric-date-color-file; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/react-option-selection.json: ticket #117; scope react-option-selection; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/react-overlays-notifications.json: ticket #123; scope react-overlays-notifications; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/react-table-viewport.json: ticket #132; scope react-table-viewport; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/react-text-entry.json: ticket #111; scope react-text-entry; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/root-files.json: ticket #157; scope root-files-157; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/shared-component-styles.json: ticket #146; scope shared-component-styles-146; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/styled-runtime.json: ticket #145; scope styled-runtime-145; revision b9051a6668bf08b91654c23925a41cdcd9b84119
- scripts/inventory/theme-contract.json: ticket #151; scope theme-contract-151; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/uix-utils-dom.json: ticket #143; scope uix-utils-dom-143; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/uix-utils-values.json: ticket #144; scope uix-utils-values-144; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/vue-actions.json: ticket #109; scope vue-actions; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/vue-choice-range.json: ticket #115; scope vue-choice-range; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/vue-collection-presentation.json: ticket #136; scope vue-collection-presentation; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/vue-core.json: ticket #150; scope vue-core-150; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/vue-disclosure-steps.json: ticket #130; scope vue-disclosure-steps; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/vue-feedback.json: ticket #142; scope vue-feedback; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/vue-media-containers.json: ticket #139; scope vue-media-containers; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/vue-menu-navigation.json: ticket #127; scope vue-menu-navigation; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/vue-numeric-date-color-file.json: ticket #121; scope vue-numeric-date-color-file; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/vue-option-selection.json: ticket #118; scope vue-option-selection; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/vue-overlays-notifications.json: ticket #124; scope vue-overlays-notifications; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/vue-table-viewport.json: ticket #133; scope vue-table-viewport; revision f3918c3b79710309009e0d41bd13a1939765031d
- scripts/inventory/vue-text-entry.json: ticket #112; scope vue-text-entry; revision f3918c3b79710309009e0d41bd13a1939765031d

Result: 30 problem(s)

Diagnostics:
- coverage: package.ultimate.ng: Multi-owner package aggregate is incomplete: unresolved families package.ultimate.ng.chart, package.ultimate.ng.editor
- coverage: package.ultimate.ng.chart: No batch input owns ticket #251
- coverage: package.ultimate.ng.editor: No batch input owns ticket #255
- coverage: package.ultimate.react: Multi-owner package aggregate is incomplete: unresolved families package.ultimate.react.chart, package.ultimate.react.editor, package.ultimate.react.messages, package.ultimate.react.ripple
- coverage: package.ultimate.react-core.config: No batch input owns ticket #267
- coverage: package.ultimate.react.chart: No batch input owns ticket #251
- coverage: package.ultimate.react.editor: No batch input owns ticket #255
- coverage: package.ultimate.react.messages: No batch input owns ticket #262
- coverage: package.ultimate.react.ripple: No batch input owns ticket #267
- coverage: package.ultimate.uix-styles.divider: No batch input owns ticket #254
- coverage: package.ultimate.uix-styles.editor: No batch input owns ticket #255
- coverage: package.ultimate.uix-styles.imagecompare: No batch input owns ticket #258
- coverage: package.ultimate.uix-styles.inplace: No batch input owns ticket #259
- coverage: package.ultimate.uix-styles.message: No batch input owns ticket #261
- coverage: package.ultimate.uix-styles.organizationchart: No batch input owns ticket #264
- coverage: package.ultimate.uix-styles.progressbar: No batch input owns ticket #265
- coverage: package.ultimate.uix-styles.progressspinner: No batch input owns ticket #266
- coverage: package.ultimate.uix-styles.ripple: No batch input owns ticket #267
- coverage: package.ultimate.uix-styles.scrollpanel: No batch input owns ticket #268
- coverage: package.ultimate.uix-styles.skeleton: No batch input owns ticket #269
- coverage: package.ultimate.uix-styles.splitter: No batch input owns ticket #270
- coverage: package.ultimate.uix-styles.stepper: No batch input owns ticket #271
- coverage: package.ultimate.uix-styles.terminal: No batch input owns ticket #274
- coverage: package.ultimate.uix-styles.timeline: No batch input owns ticket #275
- coverage: package.ultimate.uix-styles.toast: No batch input owns ticket #276
- coverage: package.ultimate.vue: Multi-owner package aggregate is incomplete: unresolved families package.ultimate.vue.chart, package.ultimate.vue.editor, package.ultimate.vue.fluid
- coverage: package.ultimate.vue-core.config: No batch input owns ticket #267
- coverage: package.ultimate.vue.chart: No batch input owns ticket #251
- coverage: package.ultimate.vue.editor: No batch input owns ticket #255
- coverage: package.ultimate.vue.fluid: No batch input owns ticket #256

Historical (not canonical):
- scripts/inventory/pilot-sample.json#angular.button: superseded by scripts/inventory/angular-actions.json#angular.button
- scripts/inventory/pilot-sample.json#react.button: superseded by scripts/inventory/react-actions.json#react.button
- scripts/inventory/pilot-sample.json#shared.button-style: no canonical counterpart
- scripts/inventory/pilot-sample.json#vue.button: superseded by scripts/inventory/vue-actions.json#vue.button
