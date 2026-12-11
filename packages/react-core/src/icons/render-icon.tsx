import * as React from "react";

/** Props an icon receives: the classes and pass-through attributes of its slot. */
export type UIconSlotProps = React.HTMLAttributes<HTMLElement> & Record<string, unknown>;

/**
 * An icon: a class string rendered on a `span`, an element that receives the
 * icon props, or a function of the icon props.
 */
export type UIconSource =
  string | React.ReactElement | ((iconProps: UIconSlotProps) => React.ReactNode);

/** Renders a custom icon with the props of the slot it fills. */
export function renderIcon(icon: UIconSource, iconProps: UIconSlotProps): React.ReactNode {
  if (typeof icon === "function") return icon(iconProps);
  if (typeof icon === "string") {
    return (
      <span
        {...iconProps}
        className={[iconProps.className, icon].filter(Boolean).join(" ") || undefined}
      />
    );
  }
  const own = icon.props as { className?: string };
  return React.cloneElement(icon as React.ReactElement<Record<string, unknown>>, {
    ...iconProps,
    className: [iconProps.className, own.className].filter(Boolean).join(" ") || undefined,
  });
}
