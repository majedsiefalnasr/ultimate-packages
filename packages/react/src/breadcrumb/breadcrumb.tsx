import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { breadcrumbStyleModule } from "./breadcrumb-style";
import type { UMenuItem } from "../menu";

/** Options handed to an item `template`, as PrimeReact's `BreadCrumb` does. */
export interface UBreadcrumbTemplateOptions {
  /** Click handler that runs `command` and `onItemClick`. */
  onClick: (event: React.MouseEvent) => void;
  /** Class of the default link. */
  className: string;
  /** Class of the default label. */
  labelClassName: string;
  /** The default content, for wrapping. */
  element: React.ReactNode;
}

/** A breadcrumb item: a menu item plus the breadcrumb-only extras. */
export interface UBreadcrumbItem extends UMenuItem {
  /** Link target (`_blank`, `_self`, ...). */
  target?: string;
  /** Extra class on the item `li`. */
  className?: string;
  /** Inline style on the item `li`. */
  style?: React.CSSProperties;
  /** Custom content for this item, replacing the default link. */
  template?: (item: UBreadcrumbItem, options: UBreadcrumbTemplateOptions) => React.ReactNode;
}

/** The imperative handle of `UBreadcrumb` (PrimeReact's `BreadCrumb` ref API). */
export interface UBreadcrumbHandle {
  /** The root `nav` element. */
  getElement: () => HTMLElement | null;
}

export interface UBreadcrumbProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "onClick" | "children"
> {
  /** An array of menuitems. */
  model?: UBreadcrumbItem[];
  /** MenuItem configuration for the home icon. */
  home?: UBreadcrumbItem;
  /** Defines a string that labels the home icon for accessibility. */
  homeAriaLabel?: string;
  /** Custom separator glyph. */
  separatorIcon?: React.ReactNode;
  /** Fired when an item is selected. */
  onItemClick?: (event: { originalEvent: React.SyntheticEvent; item: UMenuItem }) => void;
  className?: string;
  /** Drops the component classes. */
  unstyled?: boolean;
  /** Passthrough attributes per section. */
  pt?: PassThrough;
  /** Passthrough options. */
  ptOptions?: PassThroughOptions;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `BreadCrumb` component (see
 * `.vendor-extracted/react/breadcrumb/BreadCrumb.js`). Renders a trail-of-
 * links `<nav><ol>` — an optional `home` item followed by `model` entries,
 * separated by a chevron `<li role="separator">` between each rendered
 * item.
 *
 * Real PrimeReact's `BreadCrumb` composes no `Menu`/`TieredMenu` — it's a
 * standalone, independent component (verified this task's Step 1 — no
 * import of `../menu`/`../tieredmenu` in `BreadCrumb.js`). This adaptation
 * follows the same independent shape: a plain component using
 * `useComponentBase`, not composing `UMenu`.
 *
 * `aria-current="page"` is applied per real PrimeReact's own `isCurrent()`
 * helper — matches the last item (and the home item) whenever its `url`
 * equals `window.location.pathname`.
 */
export const UBreadcrumb = React.forwardRef<UBreadcrumbHandle, UBreadcrumbProps>(
  function UBreadcrumb(props, ref) {
    const {
      model = [],
      home,
      homeAriaLabel,
      separatorIcon,
      onItemClick,
      className,
      unstyled,
      pt,
      ptOptions,
      ...rest
    } = props;
    const { cx } = useComponentBase({
      componentName: "breadcrumb",
      styleModule: breadcrumbStyleModule,
      unstyled,
    });
    const { ptm } = createPassThrough("breadcrumb", { props: { pt, ptOptions } });
    const mergeProps = useMergeProps();
    const rootRef = React.useRef<HTMLElement | null>(null);

    React.useImperativeHandle(ref, () => ({ getElement: () => rootRef.current }), []);

    const isCurrent = (url?: string): "page" | undefined => {
      if (!url) return undefined;
      const path = typeof window !== "undefined" ? window.location.pathname : "";
      return url === path ? "page" : undefined;
    };

    const handleClick = (event: React.MouseEvent, item: UBreadcrumbItem) => {
      if (item.disabled) {
        event.preventDefault();
        return;
      }
      item.command?.({ originalEvent: event, item });
      onItemClick?.({ originalEvent: event, item });
      if (!item.url) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    const renderIcon = (item: UBreadcrumbItem) => {
      if (!item.icon) return null;
      if (typeof item.icon === "string") {
        return <span {...mergeProps({ className: `${cx("icon")} ${item.icon}` }, ptm("icon"))} />;
      }
      return <span {...mergeProps({ className: cx("icon") }, ptm("icon"))}>{item.icon}</span>;
    };

    const renderContent = (item: UBreadcrumbItem, isHome: boolean) => {
      const onClick = (event: React.MouseEvent) => handleClick(event, item);
      const linkClassName = cx("action") ?? "";
      const labelClassName = cx("label") ?? "";
      const element = (
        <a
          {...mergeProps(
            {
              href: item.url ?? "#",
              className: linkClassName,
              target: item.target,
              "aria-label": isHome ? homeAriaLabel : undefined,
              "aria-disabled": item.disabled,
              "aria-current": isCurrent(item.url),
              tabIndex: item.disabled ? -1 : undefined,
              onClick,
            },
            ptm("action")
          )}
        >
          {renderIcon(item)}
          {item.label && (
            <span {...mergeProps({ className: labelClassName }, ptm("label"))}>{item.label}</span>
          )}
        </a>
      );
      return item.template
        ? item.template(item, { onClick, className: linkClassName, labelClassName, element })
        : element;
    };

    const renderSeparator = (key: string) => (
      <li
        {...mergeProps({ className: cx("separator"), role: "separator" }, ptm("separator"))}
        key={key}
      >
        <span
          {...mergeProps(
            { className: cx("separatorIcon"), "aria-hidden": true },
            ptm("separatorIcon")
          )}
        >
          {separatorIcon ?? "›"}
        </span>
      </li>
    );

    const visibleModel = model.filter((item) => item.visible !== false);
    const showHome = !!home && home.visible !== false;

    return (
      <nav
        {...mergeProps(
          {
            ref: rootRef,
            className: [cx("root"), className].filter(Boolean).join(" "),
          },
          rest,
          ptm("root")
        )}
      >
        <ol {...mergeProps({ className: cx("menu") }, ptm("menu"))}>
          {showHome && home && (
            <li
              {...mergeProps(
                {
                  className: [cx("home"), home.className].filter(Boolean).join(" "),
                  style: home.style,
                  "data-u-disabled": String(!!home.disabled),
                },
                ptm("home")
              )}
            >
              {renderContent(home, true)}
            </li>
          )}
          {showHome && visibleModel.length > 0 && renderSeparator("sep_home")}
          {visibleModel.map((item, index) => (
            <React.Fragment key={item.label ?? index}>
              <li
                {...mergeProps(
                  {
                    className: [cx("menuitem", { item: true }), item.className]
                      .filter(Boolean)
                      .join(" "),
                    style: item.style,
                    "data-u-disabled": String(!!item.disabled),
                  },
                  ptm("menuitem", { context: { item, index } })
                )}
              >
                {renderContent(item, false)}
              </li>
              {index < visibleModel.length - 1 && renderSeparator(`sep_${index}`)}
            </React.Fragment>
          ))}
        </ol>
      </nav>
    );
  }
);
