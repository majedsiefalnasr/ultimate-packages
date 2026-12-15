/**
 * MenuItem interface for UMenu component.
 * Subset of PrimeNG's MenuItem containing only the fields actually used by Task 15's UMenu template.
 * @group Interface
 */
export interface UMenuItem {
  /**
   * Text of the item.
   */
  label?: string;
  /**
   * Icon of the item.
   */
  icon?: string;
  /**
   * External URL for navigation, used when `routerLink` is not set.
   */
  url?: string;
  /**
   * RouterLink definition for internal navigation.
   */
  routerLink?: string | string[];
  /**
   * Callback to execute when item is clicked.
   */
  command?: (event: unknown) => void;
  /**
   * An array of children menuitems.
   */
  items?: UMenuItem[];
  /**
   * Defines the item as a separator.
   */
  separator?: boolean;
  /**
   * When set as true, disables the menuitem.
   */
  disabled?: boolean;
  /**
   * Whether the item is visible. Defaults to `true` when unset.
   */
  visible?: boolean;
  /**
   * Target of the link, e.g. `_blank` to open in a new window.
   */
  target?: string;
  /**
   * Optional tooltip text shown on hover/focus. Real PrimeNG gates its
   * equivalent behind `showOnEllipsis` (truncation-only), which is out of
   * `UTooltip`'s scope (Task 13) — this field makes the tooltip explicitly
   * opt-in per item instead of applying `[uTooltip]="item.label"`
   * unconditionally, which would show a redundant tooltip duplicating the
   * visible label on every item regardless of whether it's truncated.
   */
  tooltip?: string;
  /** Value of the badge shown after the label (`UBreadcrumb`). */
  badge?: string | number;
  /** Extra class for the badge (`UBreadcrumb`). */
  badgeStyleClass?: string;
  /** When `false` the label is rendered as HTML instead of text (`UBreadcrumb`). */
  escape?: boolean;
  /** Native `title` of the link (`UBreadcrumb`). */
  title?: string;
  /** Native `tabindex` of the link, `0` when unset (`UBreadcrumb`). */
  tabindex?: string | number;
  /** Rendered as `data-automationid` on the link (`UBreadcrumb`). */
  automationId?: string;
  /** Extra class for the item element (`UBreadcrumb`). */
  styleClass?: string;
  /** Inline style for the item element (`UBreadcrumb`). */
  style?: Record<string, string | number>;
  /** Router link extras, passed to `routerLink` (`UBreadcrumb`). */
  queryParams?: Record<string, unknown>;
  fragment?: string;
  queryParamsHandling?: "merge" | "preserve" | "";
  preserveFragment?: boolean;
  skipLocationChange?: boolean;
  replaceUrl?: boolean;
  state?: Record<string, unknown>;
}

/**
 * Tooltip configuration options for UTooltip component.
 * Subset of PrimeNG's TooltipOptions containing only the fields used by Task 13's UTooltip.
 * @group Interface
 */
export interface UTooltipOptions {
  /**
   * Content of the tooltip.
   */
  value: string;
  /**
   * Position of the tooltip.
   */
  position?: "top" | "bottom" | "left" | "right";
  /**
   * When present, it specifies that the tooltip should be disabled.
   */
  disabled?: boolean;
}
