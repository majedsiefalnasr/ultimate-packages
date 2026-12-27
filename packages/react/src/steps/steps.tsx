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
  /** The roving tab stop, for a template that renders its own link. */
  tabIndex: number;
  /** Whether the custom step action should be exposed as disabled. */
  ariaDisabled: boolean;
  "aria-current": boolean;
  props: UStepsProps;
  actionProps: React.AnchorHTMLAttributes<HTMLAnchorElement>;
  index: number;
  active: boolean;
  disabled: boolean;
}

/** A step: a menu item plus the steps-only extras. */
export interface UStepsItem extends Omit<UMenuItem, "command"> {
  command?: (event: {
    originalEvent: React.SyntheticEvent;
    item: UMenuItem;
    index: number;
  }) => void;
  /** Link target (`_blank`, `_self`, ...). */
  target?: string;
  /** Extra class on the step's `li`. */
  className?: string;
  /** Inline style on the step's `li`. */
  style?: React.CSSProperties;
  /** Section attributes specific to this step. */
  pt?: PassThrough;
  /** Custom content for this step, replacing the default link. */
  template?:
    React.ReactNode | ((item: UStepsItem, options: UStepsTemplateOptions) => React.ReactNode);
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
    // Destructured so it never leaks onto <nav> via `...rest`.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    ptOptions,
    ...rest
  } = props;
  const { cx } = useComponentBase({
    componentName: "steps",
    styleModule: stepsStyleModule,
    unstyled,
  });
  const { ptm, ptmo } = createPassThrough("steps", { props });
  // `step` can name the number span or a group of per-step sections.
  const group = pt?.step;
  const nested =
    group &&
    typeof group === "object" &&
    ["action", "step", "icon", "label"].some((key) => key in group);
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
    const links = Array.from(listRef.current?.children ?? []).map(
      (li) =>
        li.querySelector<HTMLElement>("a, button, [role=link], [role=button]") ??
        li.querySelector<HTMLElement>("[tabindex]:not(input, textarea, select, [contenteditable])")
    );
    const current = links.indexOf(document.activeElement as HTMLElement);
    // Keys pressed elsewhere in custom content, such as an input, stay with that content.
    if (current < 0) return;
    const positions = links.map((_, position) => position);
    const isEnabled = (position: number) =>
      !!links[position] && !isItemDisabled(visible[position].item, visible[position].index);

    let target: number | undefined;
    switch (event.code) {
      case "ArrowRight":
        target = positions.slice(current + 1).find(isEnabled);
        break;
      case "ArrowLeft":
        target = positions.slice(0, current).reverse().find(isEnabled);
        break;
      case "Home":
        target = positions.find(isEnabled);
        break;
      case "End":
        target = [...positions].reverse().find(isEnabled);
        break;
      case "Enter":
        // A link or button already activates on Enter.
        if (!links[current]?.matches("a[href], button")) links[current]?.click();
        return;
      case "Space":
        event.preventDefault();
        links[current]?.click();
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
    const selection = { originalEvent: event, item: item as UMenuItem, index };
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
    const metadata = { context, parent: { props } };
    const section = (name: string) =>
      mergeProps(
        name === "step" && nested ? undefined : ptm(name, metadata),
        nested ? ptmo(group, name, metadata) : undefined,
        pt?.steps ? ptmo(pt.steps, name, metadata) : undefined,
        item.pt ? ptmo(item.pt, name, metadata) : undefined
      );
    const onClick = (event: React.MouseEvent) => onItemClick(event, item, index);
    const linkClassName = cx("itemLink");
    const labelClassName = cx("itemLabel");
    const numberClassName = cx("itemNumber");
    const iconIsClass = typeof item.icon === "string";
    const iconClassName = classNames(cx("itemIcon"), iconIsClass ? String(item.icon) : undefined);
    const actionProps = mergeProps(
      {
        href: item.url ?? "#",
        className: linkClassName,
        target: item.target,
        tabIndex: index === tabStop ? 0 : -1,
        "aria-disabled": disabled,
        onClick,
      },
      section("action")
    );

    const element = (
      <a {...actionProps}>
        <span {...mergeProps({ className: numberClassName }, section("step"))}>{index + 1}</span>
        {item.icon && (
          <span
            {...mergeProps(
              {
                className: iconClassName,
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
        {typeof item.template === "function"
          ? item.template(item, {
              onClick,
              className: linkClassName ?? "",
              labelClassName: labelClassName ?? "",
              numberClassName: numberClassName ?? "",
              iconClassName: iconClassName ?? "",
              element,
              tabIndex: index === tabStop ? 0 : -1,
              ariaDisabled: disabled,
              "aria-current": active,
              props,
              actionProps,
              index,
              active,
              disabled,
            })
          : (item.template ?? element)}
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
