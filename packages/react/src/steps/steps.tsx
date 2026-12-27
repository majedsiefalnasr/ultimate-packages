import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { stepsStyleModule } from "./steps-style";
import type { UMenuItem } from "../menu";

/** Options handed to an item `template`, as PrimeReact's `Steps` does. */
export interface UStepsTemplateOptions {
  /** Click handler that runs `onSelect` and `command`. */
  onClick: (event: React.MouseEvent) => void;
  /** Class of the default link. */
  className: string;
  /** Class of the default label. */
  labelClassName: string;
  /** Class of the default step number. */
  numberClassName: string;
  /** Class of the default icon. */
  iconClassName: string;
  /** The default content, for wrapping. */
  element: React.ReactNode;
  index: number;
  active: boolean;
  disabled: boolean;
}

/** A step: a menu item plus the steps-only extras. */
export interface UStepsItem extends UMenuItem {
  /** Link target (`_blank`, `_self`, ...). */
  target?: string;
  /** Extra class on the step's `li`. */
  className?: string;
  /** Inline style on the step's `li`. */
  style?: React.CSSProperties;
  /** Custom content for this step, replacing the default link. */
  template?: (item: UStepsItem, options: UStepsTemplateOptions) => React.ReactNode;
}

export interface UStepsProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "onSelect" | "children"
> {
  /** An array of menu items. */
  model?: UStepsItem[];
  /** Index of the active item. */
  activeIndex?: number;
  /** Whether the items are clickable or not. */
  readonly?: boolean;
  /** Callback to invoke when the new step is selected. */
  onSelect?: (event: {
    originalEvent: React.SyntheticEvent;
    item: UMenuItem;
    index: number;
  }) => void;
  className?: string;
  /** Drops the component classes. */
  unstyled?: boolean;
  /** Passthrough attributes per section. */
  pt?: PassThrough;
  /** Passthrough options. */
  ptOptions?: PassThroughOptions;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `Steps` component (see
 * `.vendor-extracted/react/steps/Steps.js`). Renders a linear, read-only-
 * by-default step *indicator* for a wizard workflow — distinct from
 * `UStepper`, which is an interactive, content-switching component.
 *
 * Real PrimeReact's `Steps` (no import of `../menu`) is a standalone,
 * independent component driven by a flat `MenuItem[]` model and an
 * `activeIndex`, not a composition of `Menu`.
 */
export const USteps = React.forwardRef<HTMLElement, UStepsProps>(function USteps(props, ref) {
  const {
    model = [],
    activeIndex = 0,
    readonly = true,
    onSelect,
    className,
    unstyled,
    pt,
    ptOptions,
    ...rest
  } = props;
  const { cx } = useComponentBase({
    componentName: "steps",
    styleModule: stepsStyleModule,
    unstyled,
  });
  const { ptm } = createPassThrough("steps", { props: { pt, ptOptions } });
  const mergeProps = useMergeProps();
  const listRef = React.useRef<HTMLOListElement>(null);
  // Model index of the step that last received focus, while focus stays in the list.
  const [focusedIndex, setFocusedIndex] = React.useState<number | null>(null);

  const classNames = (...parts: (string | undefined)[]) =>
    parts.filter(Boolean).join(" ") || undefined;

  const isItemDisabled = (item: UStepsItem, index: number) =>
    !!item.disabled || (readonly && index !== activeIndex);

  const visible = model
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => item.visible !== false);

  // One tab stop: the focused step, else the active one, else the first enabled one.
  const enabled = visible.filter(({ item, index }) => !isItemDisabled(item, index));
  const tabStop = (
    enabled.find(({ index }) => index === focusedIndex) ??
    enabled.find(({ index }) => index === activeIndex) ??
    enabled[0]
  )?.index;

  const onKeyDown = (event: React.KeyboardEvent) => {
    const links = Array.from(listRef.current?.children ?? []).map((li) => li.querySelector("a"));
    const current = links.indexOf(document.activeElement as HTMLAnchorElement);
    const positions = links.map((_, position) => position);
    const isEnabled = (position: number) =>
      !!links[position] && !isItemDisabled(visible[position].item, visible[position].index);

    let target: number | undefined;
    switch (event.code) {
      case "ArrowRight":
        target = positions.slice(current + 1).find(isEnabled);
        break;
      case "ArrowLeft":
        target = positions.slice(0, Math.max(current, 0)).reverse().find(isEnabled);
        break;
      case "Home":
        target = positions.find(isEnabled);
        break;
      case "End":
        target = [...positions].reverse().find(isEnabled);
        break;
      case "Space":
        // Enter already activates a focused link; Space does not.
        if (current >= 0) {
          event.preventDefault();
          links[current]?.click();
        }
        return;
      default:
        return;
    }

    event.preventDefault();
    if (target !== undefined) links[target]?.focus();
  };

  const onBlur = (event: React.FocusEvent) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocusedIndex(null);
  };

  const onItemClick = (event: React.MouseEvent, item: UStepsItem, index: number) => {
    if (readonly || item.disabled) {
      event.preventDefault();
      return;
    }
    const selection = { originalEvent: event, item, index };
    onSelect?.(selection);
    item.command?.(selection);
    if (!item.url) {
      event.preventDefault();
    }
  };

  const renderItem = (item: UStepsItem, index: number, position: number) => {
    const active = index === activeIndex;
    const disabled = isItemDisabled(item, index);
    const context = {
      item,
      index,
      count: visible.length,
      first: position === 0,
      last: position === visible.length - 1,
      active,
      disabled,
    };
    const section = (name: string) => ptm(name, { context });
    const onClick = (event: React.MouseEvent) => onItemClick(event, item, index);
    const linkClassName = cx("itemLink");
    const labelClassName = cx("itemLabel");
    const numberClassName = cx("itemNumber");
    const iconClassName = cx("itemIcon");
    const iconIsClass = typeof item.icon === "string";

    const element = (
      <a
        {...mergeProps(
          {
            href: item.url ?? "#",
            className: linkClassName,
            target: item.target,
            tabIndex: index === tabStop ? 0 : -1,
            "aria-disabled": disabled,
            onClick,
          },
          section("action")
        )}
      >
        <span {...mergeProps({ className: numberClassName }, section("step"))}>{index + 1}</span>
        {item.icon && (
          <span
            {...mergeProps(
              {
                className: classNames(iconClassName, iconIsClass ? String(item.icon) : undefined),
              },
              section("icon")
            )}
          >
            {iconIsClass ? null : item.icon}
          </span>
        )}
        {item.label && (
          <span {...mergeProps({ className: labelClassName }, section("label"))}>{item.label}</span>
        )}
      </a>
    );

    return (
      <li
        key={item.label ?? index}
        {...mergeProps(
          {
            className: classNames(cx("item", { active, disabled }), item.className),
            style: item.style,
            "aria-current": active ? ("step" as const) : undefined,
            onFocus: () => setFocusedIndex(index),
          },
          section("menuitem")
        )}
      >
        {item.template
          ? item.template(item, {
              onClick,
              className: linkClassName ?? "",
              labelClassName: labelClassName ?? "",
              numberClassName: numberClassName ?? "",
              iconClassName: iconClassName ?? "",
              element,
              index,
              active,
              disabled,
            })
          : element}
      </li>
    );
  };

  return (
    <nav {...mergeProps({ ref, className: classNames(cx("root"), className) }, rest, ptm("root"))}>
      <ol {...mergeProps({ ref: listRef, className: cx("list"), onKeyDown, onBlur }, ptm("menu"))}>
        {visible.map(({ item, index }, position) => renderItem(item, index, position))}
      </ol>
    </nav>
  );
});
