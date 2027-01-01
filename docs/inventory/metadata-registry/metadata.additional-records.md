# Additional component metadata records

ID: metadata.additional-records

Framework: shared; availability: internal

## Authored interpretation

Source ownership for the expanded registry beyond the individually described records.

## Framework surface

98 additional ComponentMetadata constants are declared in the owned files, each importing SCHEMA_VERSION from @ultimate/component-schema and included in ALL_COMPONENTS. Ownership, single export declaration, SCHEMA_VERSION import and ALL_COMPONENTS membership were verified against current source; full field-by-field parity against framework sources was not re-read in this pass.

## Public exports

None; owned internal source.

## Owned source and evidence

packages/component-metadata/src/records/accordion-content.ts
packages/component-metadata/src/records/accordion-header.ts
packages/component-metadata/src/records/accordion-panel.ts
packages/component-metadata/src/records/accordion.ts
packages/component-metadata/src/records/animate-on-scroll.ts
packages/component-metadata/src/records/autocomplete.ts
packages/component-metadata/src/records/autofocus.ts
packages/component-metadata/src/records/avatar-group.ts
packages/component-metadata/src/records/avatar.ts
packages/component-metadata/src/records/badge.ts
packages/component-metadata/src/records/block-ui.ts
packages/component-metadata/src/records/breadcrumb.ts
packages/component-metadata/src/records/button-group.ts
packages/component-metadata/src/records/card.ts
packages/component-metadata/src/records/carousel.ts
packages/component-metadata/src/records/cascade-select.ts
packages/component-metadata/src/records/chart.ts
packages/component-metadata/src/records/checkbox-group.ts
packages/component-metadata/src/records/chip.ts
packages/component-metadata/src/records/color-picker.ts
packages/component-metadata/src/records/confirm-dialog.ts
packages/component-metadata/src/records/confirm-popup.ts
packages/component-metadata/src/records/context-menu.ts
packages/component-metadata/src/records/data-scroller.ts
packages/component-metadata/src/records/data-view.ts
packages/component-metadata/src/records/date-picker.ts
packages/component-metadata/src/records/deferred-content.ts
packages/component-metadata/src/records/divider.ts
packages/component-metadata/src/records/dock.ts
packages/component-metadata/src/records/drawer.ts
packages/component-metadata/src/records/dynamic-dialog.ts
packages/component-metadata/src/records/editor.ts
packages/component-metadata/src/records/fieldset.ts
packages/component-metadata/src/records/file-upload.ts
packages/component-metadata/src/records/float-label.ts
packages/component-metadata/src/records/fluid.ts
packages/component-metadata/src/records/focus-trap.ts
packages/component-metadata/src/records/galleria.ts
packages/component-metadata/src/records/icon-field.ts
packages/component-metadata/src/records/ifta-label.ts
packages/component-metadata/src/records/image-compare.ts
packages/component-metadata/src/records/image.ts
packages/component-metadata/src/records/inline-message.ts
packages/component-metadata/src/records/inplace.ts
packages/component-metadata/src/records/input-chips.ts
packages/component-metadata/src/records/input-group.ts
packages/component-metadata/src/records/input-mask.ts
packages/component-metadata/src/records/input-number.ts
packages/component-metadata/src/records/input-otp.ts
packages/component-metadata/src/records/input-switch.ts
packages/component-metadata/src/records/input-text.ts
packages/component-metadata/src/records/input-textarea.ts
packages/component-metadata/src/records/key-filter.ts
packages/component-metadata/src/records/knob.ts
packages/component-metadata/src/records/listbox.ts
packages/component-metadata/src/records/mega-menu.ts
packages/component-metadata/src/records/mention.ts
packages/component-metadata/src/records/menubar.ts
packages/component-metadata/src/records/message.ts
packages/component-metadata/src/records/messages.ts
packages/component-metadata/src/records/meter-group.ts
packages/component-metadata/src/records/multi-select.ts
packages/component-metadata/src/records/multi-state-checkbox.ts
packages/component-metadata/src/records/order-list.ts
packages/component-metadata/src/records/organization-chart.ts
packages/component-metadata/src/records/overlay-badge.ts
packages/component-metadata/src/records/panel-menu.ts
packages/component-metadata/src/records/panel.ts
packages/component-metadata/src/records/password.ts
packages/component-metadata/src/records/pick-list.ts
packages/component-metadata/src/records/popover.ts
packages/component-metadata/src/records/progress-bar.ts
packages/component-metadata/src/records/progress-spinner.ts
packages/component-metadata/src/records/radio-button.ts
packages/component-metadata/src/records/rating.ts
packages/component-metadata/src/records/ripple.ts
packages/component-metadata/src/records/scroll-panel.ts
packages/component-metadata/src/records/scroll-top.ts
packages/component-metadata/src/records/select-button.ts
packages/component-metadata/src/records/select.ts
packages/component-metadata/src/records/skeleton.ts
packages/component-metadata/src/records/slider.ts
packages/component-metadata/src/records/speed-dial.ts
packages/component-metadata/src/records/split-button.ts
packages/component-metadata/src/records/splitter.ts
packages/component-metadata/src/records/stepper.ts
packages/component-metadata/src/records/style-class.ts
packages/component-metadata/src/records/tabs.ts
packages/component-metadata/src/records/tag.ts
packages/component-metadata/src/records/terminal.ts
packages/component-metadata/src/records/textarea.ts
packages/component-metadata/src/records/tiered-menu.ts
packages/component-metadata/src/records/timeline.ts
packages/component-metadata/src/records/toast.ts
packages/component-metadata/src/records/toggle-button.ts
packages/component-metadata/src/records/toggle-switch.ts
packages/component-metadata/src/records/toolbar.ts
packages/component-metadata/src/records/tri-state-checkbox.ts

```text
packages/component-metadata/src/records/accordion-content.ts: export const ACCORDION_CONTENT_METADATA: ComponentMetadata
packages/component-metadata/src/records/accordion-header.ts: export const ACCORDION_HEADER_METADATA: ComponentMetadata
packages/component-metadata/src/records/accordion-panel.ts: export const ACCORDION_PANEL_METADATA: ComponentMetadata
packages/component-metadata/src/records/accordion.ts: export const ACCORDION_METADATA: ComponentMetadata
packages/component-metadata/src/records/animate-on-scroll.ts: export const ANIMATE_ON_SCROLL_METADATA: ComponentMetadata
packages/component-metadata/src/records/autocomplete.ts: export const AUTO_COMPLETE_METADATA: ComponentMetadata
packages/component-metadata/src/records/autofocus.ts: export const AUTO_FOCUS_METADATA: ComponentMetadata
packages/component-metadata/src/records/avatar-group.ts: export const AVATAR_GROUP_METADATA: ComponentMetadata
packages/component-metadata/src/records/avatar.ts: export const AVATAR_METADATA: ComponentMetadata
packages/component-metadata/src/records/badge.ts: export const BADGE_METADATA: ComponentMetadata
packages/component-metadata/src/records/block-ui.ts: export const BLOCK_UI_METADATA: ComponentMetadata
packages/component-metadata/src/records/breadcrumb.ts: export const BREADCRUMB_METADATA: ComponentMetadata
packages/component-metadata/src/records/button-group.ts: export const BUTTON_GROUP_METADATA: ComponentMetadata
packages/component-metadata/src/records/card.ts: export const CARD_METADATA: ComponentMetadata
packages/component-metadata/src/records/carousel.ts: export const CAROUSEL_METADATA: ComponentMetadata
packages/component-metadata/src/records/cascade-select.ts: export const CASCADE_SELECT_METADATA: ComponentMetadata
packages/component-metadata/src/records/chart.ts: export const CHART_METADATA: ComponentMetadata
packages/component-metadata/src/records/checkbox-group.ts: export const CHECKBOX_GROUP_METADATA: ComponentMetadata
packages/component-metadata/src/records/chip.ts: export const CHIP_METADATA: ComponentMetadata
packages/component-metadata/src/records/color-picker.ts: export const COLOR_PICKER_METADATA: ComponentMetadata
packages/component-metadata/src/records/confirm-dialog.ts: export const CONFIRM_DIALOG_METADATA: ComponentMetadata
packages/component-metadata/src/records/confirm-popup.ts: export const CONFIRM_POPUP_METADATA: ComponentMetadata
packages/component-metadata/src/records/context-menu.ts: export const CONTEXT_MENU_METADATA: ComponentMetadata
packages/component-metadata/src/records/data-scroller.ts: export const DATA_SCROLLER_METADATA: ComponentMetadata
packages/component-metadata/src/records/data-view.ts: export const DATA_VIEW_METADATA: ComponentMetadata
packages/component-metadata/src/records/date-picker.ts: export const DATE_PICKER_METADATA: ComponentMetadata
packages/component-metadata/src/records/deferred-content.ts: export const DEFERRED_CONTENT_METADATA: ComponentMetadata
packages/component-metadata/src/records/divider.ts: export const DIVIDER_METADATA: ComponentMetadata
packages/component-metadata/src/records/dock.ts: export const DOCK_METADATA: ComponentMetadata
packages/component-metadata/src/records/drawer.ts: export const DRAWER_METADATA: ComponentMetadata
packages/component-metadata/src/records/dynamic-dialog.ts: export const DYNAMIC_DIALOG_METADATA: ComponentMetadata
packages/component-metadata/src/records/editor.ts: export const EDITOR_METADATA: ComponentMetadata
packages/component-metadata/src/records/fieldset.ts: export const FIELDSET_METADATA: ComponentMetadata
packages/component-metadata/src/records/file-upload.ts: export const FILE_UPLOAD_METADATA: ComponentMetadata
packages/component-metadata/src/records/float-label.ts: export const FLOAT_LABEL_METADATA: ComponentMetadata
packages/component-metadata/src/records/fluid.ts: export const FLUID_METADATA: ComponentMetadata
packages/component-metadata/src/records/focus-trap.ts: export const FOCUS_TRAP_METADATA: ComponentMetadata
packages/component-metadata/src/records/galleria.ts: export const GALLERIA_METADATA: ComponentMetadata
packages/component-metadata/src/records/icon-field.ts: export const ICON_FIELD_METADATA: ComponentMetadata
packages/component-metadata/src/records/ifta-label.ts: export const IFTA_LABEL_METADATA: ComponentMetadata
packages/component-metadata/src/records/image-compare.ts: export const IMAGE_COMPARE_METADATA: ComponentMetadata
packages/component-metadata/src/records/image.ts: export const IMAGE_METADATA: ComponentMetadata
packages/component-metadata/src/records/inline-message.ts: export const INLINE_MESSAGE_METADATA: ComponentMetadata
packages/component-metadata/src/records/inplace.ts: export const INPLACE_METADATA: ComponentMetadata
packages/component-metadata/src/records/input-chips.ts: export const INPUT_CHIPS_METADATA: ComponentMetadata
packages/component-metadata/src/records/input-group.ts: export const INPUT_GROUP_METADATA: ComponentMetadata
packages/component-metadata/src/records/input-mask.ts: export const INPUT_MASK_METADATA: ComponentMetadata
packages/component-metadata/src/records/input-number.ts: export const INPUT_NUMBER_METADATA: ComponentMetadata
packages/component-metadata/src/records/input-otp.ts: export const INPUT_OTP_METADATA: ComponentMetadata
packages/component-metadata/src/records/input-switch.ts: export const INPUT_SWITCH_METADATA: ComponentMetadata
packages/component-metadata/src/records/input-text.ts: export const INPUT_TEXT_METADATA: ComponentMetadata
packages/component-metadata/src/records/input-textarea.ts: export const INPUT_TEXTAREA_METADATA: ComponentMetadata
packages/component-metadata/src/records/key-filter.ts: export const KEY_FILTER_METADATA: ComponentMetadata
packages/component-metadata/src/records/knob.ts: export const KNOB_METADATA: ComponentMetadata
packages/component-metadata/src/records/listbox.ts: export const LISTBOX_METADATA: ComponentMetadata
packages/component-metadata/src/records/mega-menu.ts: export const MEGA_MENU_METADATA: ComponentMetadata
packages/component-metadata/src/records/mention.ts: export const MENTION_METADATA: ComponentMetadata
packages/component-metadata/src/records/menubar.ts: export const MENUBAR_METADATA: ComponentMetadata
packages/component-metadata/src/records/message.ts: export const MESSAGE_METADATA: ComponentMetadata
packages/component-metadata/src/records/messages.ts: export const MESSAGES_METADATA: ComponentMetadata
packages/component-metadata/src/records/meter-group.ts: export const METER_GROUP_METADATA: ComponentMetadata
packages/component-metadata/src/records/multi-select.ts: export const MULTI_SELECT_METADATA: ComponentMetadata
packages/component-metadata/src/records/multi-state-checkbox.ts: export const MULTI_STATE_CHECKBOX_METADATA: ComponentMetadata
packages/component-metadata/src/records/order-list.ts: export const ORDER_LIST_METADATA: ComponentMetadata
packages/component-metadata/src/records/organization-chart.ts: export const ORGANIZATION_CHART_METADATA: ComponentMetadata
packages/component-metadata/src/records/overlay-badge.ts: export const OVERLAY_BADGE_METADATA: ComponentMetadata
packages/component-metadata/src/records/panel-menu.ts: export const PANEL_MENU_METADATA: ComponentMetadata
packages/component-metadata/src/records/panel.ts: export const PANEL_METADATA: ComponentMetadata
packages/component-metadata/src/records/password.ts: export const PASSWORD_METADATA: ComponentMetadata
packages/component-metadata/src/records/pick-list.ts: export const PICK_LIST_METADATA: ComponentMetadata
packages/component-metadata/src/records/popover.ts: export const POPOVER_METADATA: ComponentMetadata
packages/component-metadata/src/records/progress-bar.ts: export const PROGRESS_BAR_METADATA: ComponentMetadata
packages/component-metadata/src/records/progress-spinner.ts: export const PROGRESS_SPINNER_METADATA: ComponentMetadata
packages/component-metadata/src/records/radio-button.ts: export const RADIO_BUTTON_METADATA: ComponentMetadata
packages/component-metadata/src/records/rating.ts: export const RATING_METADATA: ComponentMetadata
packages/component-metadata/src/records/ripple.ts: export const RIPPLE_METADATA: ComponentMetadata
packages/component-metadata/src/records/scroll-panel.ts: export const SCROLL_PANEL_METADATA: ComponentMetadata
packages/component-metadata/src/records/scroll-top.ts: export const SCROLL_TOP_METADATA: ComponentMetadata
packages/component-metadata/src/records/select-button.ts: export const SELECT_BUTTON_METADATA: ComponentMetadata
packages/component-metadata/src/records/select.ts: export const SELECT_METADATA: ComponentMetadata
packages/component-metadata/src/records/skeleton.ts: export const SKELETON_METADATA: ComponentMetadata
packages/component-metadata/src/records/slider.ts: export const SLIDER_METADATA: ComponentMetadata
packages/component-metadata/src/records/speed-dial.ts: export const SPEED_DIAL_METADATA: ComponentMetadata
packages/component-metadata/src/records/split-button.ts: export const SPLIT_BUTTON_METADATA: ComponentMetadata
packages/component-metadata/src/records/splitter.ts: export const SPLITTER_METADATA: ComponentMetadata
packages/component-metadata/src/records/stepper.ts: export const STEPPER_METADATA: ComponentMetadata
packages/component-metadata/src/records/style-class.ts: export const STYLE_CLASS_METADATA: ComponentMetadata
packages/component-metadata/src/records/tabs.ts: export const TABS_METADATA: ComponentMetadata
packages/component-metadata/src/records/tag.ts: export const TAG_METADATA: ComponentMetadata
packages/component-metadata/src/records/terminal.ts: export const TERMINAL_METADATA: ComponentMetadata
packages/component-metadata/src/records/textarea.ts: export const TEXTAREA_METADATA: ComponentMetadata
packages/component-metadata/src/records/tiered-menu.ts: export const TIERED_MENU_METADATA: ComponentMetadata
packages/component-metadata/src/records/timeline.ts: export const TIMELINE_METADATA: ComponentMetadata
packages/component-metadata/src/records/toast.ts: export const TOAST_METADATA: ComponentMetadata
packages/component-metadata/src/records/toggle-button.ts: export const TOGGLE_BUTTON_METADATA: ComponentMetadata
packages/component-metadata/src/records/toggle-switch.ts: export const TOGGLE_SWITCH_METADATA: ComponentMetadata
packages/component-metadata/src/records/toolbar.ts: export const TOOLBAR_METADATA: ComponentMetadata
packages/component-metadata/src/records/tri-state-checkbox.ts: export const TRI_STATE_CHECKBOX_METADATA: ComponentMetadata
```

## Relationships

metadata.root
metadata.drift
package.ultimate.component-schema.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The owned metadata declarations and their inclusion in ALL_COMPONENTS are present in source."
  }
]
```
