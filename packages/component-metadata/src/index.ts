import type { ComponentMetadata } from "@ultimate/component-schema";
import { ACCORDION_METADATA } from "./records/accordion";
import { ACCORDION_CONTENT_METADATA } from "./records/accordion-content";
import { ACCORDION_HEADER_METADATA } from "./records/accordion-header";
import { ACCORDION_PANEL_METADATA } from "./records/accordion-panel";
import { ANIMATE_ON_SCROLL_METADATA } from "./records/animate-on-scroll";
import { AUTO_COMPLETE_METADATA } from "./records/autocomplete";
import { AUTO_FOCUS_METADATA } from "./records/autofocus";
import { AVATAR_METADATA } from "./records/avatar";
import { AVATAR_GROUP_METADATA } from "./records/avatar-group";
import { BADGE_METADATA } from "./records/badge";
import { BLOCK_UI_METADATA } from "./records/block-ui";
import { BREADCRUMB_METADATA } from "./records/breadcrumb";
import { BUTTON_METADATA } from "./records/button";
import { BUTTON_GROUP_METADATA } from "./records/button-group";
import { CARD_METADATA } from "./records/card";
import { CAROUSEL_METADATA } from "./records/carousel";
import { CASCADE_SELECT_METADATA } from "./records/cascade-select";
import { CHART_METADATA } from "./records/chart";
import { CHECKBOX_METADATA } from "./records/checkbox";
import { CHECKBOX_GROUP_METADATA } from "./records/checkbox-group";
import { CHIP_METADATA } from "./records/chip";
import { COLOR_PICKER_METADATA } from "./records/color-picker";
import { CONFIRM_DIALOG_METADATA } from "./records/confirm-dialog";
import { CONFIRM_POPUP_METADATA } from "./records/confirm-popup";
import { CONTEXT_MENU_METADATA } from "./records/context-menu";
import { DATA_SCROLLER_METADATA } from "./records/data-scroller";
import { DATA_VIEW_METADATA } from "./records/data-view";
import { DATE_PICKER_METADATA } from "./records/date-picker";
import { DEFERRED_CONTENT_METADATA } from "./records/deferred-content";
import { DIALOG_METADATA } from "./records/dialog";
import { DIVIDER_METADATA } from "./records/divider";
import { DOCK_METADATA } from "./records/dock";
import { DRAWER_METADATA } from "./records/drawer";
import { DYNAMIC_DIALOG_METADATA } from "./records/dynamic-dialog";
import { EDITOR_METADATA } from "./records/editor";
import { FIELDSET_METADATA } from "./records/fieldset";
import { FILE_UPLOAD_METADATA } from "./records/file-upload";
import { FLOAT_LABEL_METADATA } from "./records/float-label";
import { FLUID_METADATA } from "./records/fluid";
import { FOCUS_TRAP_METADATA } from "./records/focus-trap";
import { GALLERIA_METADATA } from "./records/galleria";
import { ICON_FIELD_METADATA } from "./records/icon-field";
import { IFTA_LABEL_METADATA } from "./records/ifta-label";
import { IMAGE_METADATA } from "./records/image";
import { IMAGE_COMPARE_METADATA } from "./records/image-compare";
import { INLINE_MESSAGE_METADATA } from "./records/inline-message";
import { INPLACE_METADATA } from "./records/inplace";
import { INPUT_CHIPS_METADATA } from "./records/input-chips";
import { INPUT_GROUP_METADATA } from "./records/input-group";
import { INPUT_MASK_METADATA } from "./records/input-mask";
import { INPUT_NUMBER_METADATA } from "./records/input-number";
import { INPUT_OTP_METADATA } from "./records/input-otp";
import { INPUT_SWITCH_METADATA } from "./records/input-switch";
import { INPUT_TEXT_METADATA } from "./records/input-text";
import { INPUT_TEXTAREA_METADATA } from "./records/input-textarea";
import { KEY_FILTER_METADATA } from "./records/key-filter";
import { KNOB_METADATA } from "./records/knob";
import { LISTBOX_METADATA } from "./records/listbox";
import { MEGA_MENU_METADATA } from "./records/mega-menu";
import { MENTION_METADATA } from "./records/mention";
import { MENU_METADATA } from "./records/menu";
import { MENUBAR_METADATA } from "./records/menubar";
import { MESSAGE_METADATA } from "./records/message";
import { MESSAGES_METADATA } from "./records/messages";
import { METER_GROUP_METADATA } from "./records/meter-group";
import { MULTI_SELECT_METADATA } from "./records/multi-select";
import { MULTI_STATE_CHECKBOX_METADATA } from "./records/multi-state-checkbox";
import { ORDER_LIST_METADATA } from "./records/order-list";
import { ORGANIZATION_CHART_METADATA } from "./records/organization-chart";
import { OVERLAY_BADGE_METADATA } from "./records/overlay-badge";
import { PAGINATOR_METADATA } from "./records/paginator";
import { PANEL_METADATA } from "./records/panel";
import { PANEL_MENU_METADATA } from "./records/panel-menu";
import { PASSWORD_METADATA } from "./records/password";
import { PICK_LIST_METADATA } from "./records/pick-list";
import { POPOVER_METADATA } from "./records/popover";
import { PROGRESS_BAR_METADATA } from "./records/progress-bar";
import { PROGRESS_SPINNER_METADATA } from "./records/progress-spinner";
import { RADIO_BUTTON_METADATA } from "./records/radio-button";
import { RATING_METADATA } from "./records/rating";
import { RIPPLE_METADATA } from "./records/ripple";
import { SCROLL_PANEL_METADATA } from "./records/scroll-panel";
import { SCROLL_TOP_METADATA } from "./records/scroll-top";
import { SCROLLER_METADATA } from "./records/scroller";
import { SELECT_METADATA } from "./records/select";
import { SELECT_BUTTON_METADATA } from "./records/select-button";
import { SKELETON_METADATA } from "./records/skeleton";
import { SLIDER_METADATA } from "./records/slider";
import { SPEED_DIAL_METADATA } from "./records/speed-dial";
import { SPLIT_BUTTON_METADATA } from "./records/split-button";
import { SPLITTER_METADATA } from "./records/splitter";
import { STEPPER_METADATA } from "./records/stepper";
import { STEPS_METADATA } from "./records/steps";
import { STYLE_CLASS_METADATA } from "./records/style-class";
import { TABLE_METADATA } from "./records/table";
import { TABS_METADATA } from "./records/tabs";
import { TAG_METADATA } from "./records/tag";
import { TERMINAL_METADATA } from "./records/terminal";
import { TEXTAREA_METADATA } from "./records/textarea";
import { TIERED_MENU_METADATA } from "./records/tiered-menu";
import { TIMELINE_METADATA } from "./records/timeline";
import { TOAST_METADATA } from "./records/toast";
import { TOGGLE_BUTTON_METADATA } from "./records/toggle-button";
import { TOGGLE_SWITCH_METADATA } from "./records/toggle-switch";
import { TOOLBAR_METADATA } from "./records/toolbar";
import { TOOLTIP_METADATA } from "./records/tooltip";
import { TRI_STATE_CHECKBOX_METADATA } from "./records/tri-state-checkbox";

export const ALL_COMPONENTS: ComponentMetadata[] = [
  ACCORDION_METADATA,
  ACCORDION_CONTENT_METADATA,
  ACCORDION_HEADER_METADATA,
  ACCORDION_PANEL_METADATA,
  ANIMATE_ON_SCROLL_METADATA,
  AUTO_COMPLETE_METADATA,
  AUTO_FOCUS_METADATA,
  AVATAR_METADATA,
  AVATAR_GROUP_METADATA,
  BADGE_METADATA,
  BLOCK_UI_METADATA,
  BREADCRUMB_METADATA,
  BUTTON_METADATA,
  BUTTON_GROUP_METADATA,
  CARD_METADATA,
  CAROUSEL_METADATA,
  CASCADE_SELECT_METADATA,
  CHART_METADATA,
  CHECKBOX_METADATA,
  CHECKBOX_GROUP_METADATA,
  CHIP_METADATA,
  COLOR_PICKER_METADATA,
  CONFIRM_DIALOG_METADATA,
  CONFIRM_POPUP_METADATA,
  CONTEXT_MENU_METADATA,
  DATA_SCROLLER_METADATA,
  DATA_VIEW_METADATA,
  DATE_PICKER_METADATA,
  DEFERRED_CONTENT_METADATA,
  DIALOG_METADATA,
  DIVIDER_METADATA,
  DOCK_METADATA,
  DRAWER_METADATA,
  DYNAMIC_DIALOG_METADATA,
  EDITOR_METADATA,
  FIELDSET_METADATA,
  FILE_UPLOAD_METADATA,
  FLOAT_LABEL_METADATA,
  FLUID_METADATA,
  FOCUS_TRAP_METADATA,
  GALLERIA_METADATA,
  ICON_FIELD_METADATA,
  IFTA_LABEL_METADATA,
  IMAGE_METADATA,
  IMAGE_COMPARE_METADATA,
  INLINE_MESSAGE_METADATA,
  INPLACE_METADATA,
  INPUT_CHIPS_METADATA,
  INPUT_GROUP_METADATA,
  INPUT_MASK_METADATA,
  INPUT_NUMBER_METADATA,
  INPUT_OTP_METADATA,
  INPUT_SWITCH_METADATA,
  INPUT_TEXT_METADATA,
  INPUT_TEXTAREA_METADATA,
  KEY_FILTER_METADATA,
  KNOB_METADATA,
  LISTBOX_METADATA,
  MEGA_MENU_METADATA,
  MENTION_METADATA,
  MENU_METADATA,
  MENUBAR_METADATA,
  MESSAGE_METADATA,
  MESSAGES_METADATA,
  METER_GROUP_METADATA,
  MULTI_SELECT_METADATA,
  MULTI_STATE_CHECKBOX_METADATA,
  ORDER_LIST_METADATA,
  ORGANIZATION_CHART_METADATA,
  OVERLAY_BADGE_METADATA,
  PAGINATOR_METADATA,
  PANEL_METADATA,
  PANEL_MENU_METADATA,
  PASSWORD_METADATA,
  PICK_LIST_METADATA,
  POPOVER_METADATA,
  PROGRESS_BAR_METADATA,
  PROGRESS_SPINNER_METADATA,
  RADIO_BUTTON_METADATA,
  RATING_METADATA,
  RIPPLE_METADATA,
  SCROLL_PANEL_METADATA,
  SCROLL_TOP_METADATA,
  SCROLLER_METADATA,
  SELECT_METADATA,
  SELECT_BUTTON_METADATA,
  SKELETON_METADATA,
  SLIDER_METADATA,
  SPEED_DIAL_METADATA,
  SPLIT_BUTTON_METADATA,
  SPLITTER_METADATA,
  STEPPER_METADATA,
  STEPS_METADATA,
  STYLE_CLASS_METADATA,
  TABLE_METADATA,
  TABS_METADATA,
  TAG_METADATA,
  TERMINAL_METADATA,
  TEXTAREA_METADATA,
  TIERED_MENU_METADATA,
  TIMELINE_METADATA,
  TOAST_METADATA,
  TOGGLE_BUTTON_METADATA,
  TOGGLE_SWITCH_METADATA,
  TOOLBAR_METADATA,
  TOOLTIP_METADATA,
  TRI_STATE_CHECKBOX_METADATA,
];
