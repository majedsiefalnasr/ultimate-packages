import type { ComponentMetadata } from "@ultimate/component-schema";
import { BUTTON_METADATA } from "./records/button";
import { CHART_METADATA } from "./records/chart";
import { CHECKBOX_METADATA } from "./records/checkbox";
import { DIALOG_METADATA } from "./records/dialog";
import { MENU_METADATA } from "./records/menu";
import { PAGINATOR_METADATA } from "./records/paginator";
import { SCROLLER_METADATA } from "./records/scroller";
import { TABLE_METADATA } from "./records/table";
import { TOOLTIP_METADATA } from "./records/tooltip";

export const ALL_COMPONENTS: ComponentMetadata[] = [
  BUTTON_METADATA,
  CHART_METADATA,
  CHECKBOX_METADATA,
  DIALOG_METADATA,
  MENU_METADATA,
  PAGINATOR_METADATA,
  SCROLLER_METADATA,
  TABLE_METADATA,
  TOOLTIP_METADATA,
];
