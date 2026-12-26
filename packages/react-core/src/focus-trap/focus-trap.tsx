import * as React from "react";
import {
  getFirstFocusableElement,
  getFocusTrapBoundary,
  getLastFocusableElement,
} from "@ultimate/uix-utils";
import { useMountEffect } from "../hooks";

export interface FocusTrapProps {
  children: React.ReactNode;
  autoFocus?: boolean;
  disabled?: boolean;
  autoFocusSelector?: string;
  firstFocusableSelector?: string;
  lastFocusableSelector?: string;
  tabIndex?: number;
}

export interface FocusTrapHandle {
  props: FocusTrapProps;
  getInk(): HTMLSpanElement | null;
  getTarget(): Element | null;
}

export const FocusTrap = React.forwardRef<FocusTrapHandle, FocusTrapProps>(function FocusTrap(
  {
    children,
    autoFocus = false,
    disabled = false,
    autoFocusSelector = "",
    firstFocusableSelector = "",
    lastFocusableSelector = "",
    tabIndex = 0,
  },
  ref
): React.ReactElement {
  const firstRef = React.useRef<HTMLSpanElement>(null);
  const lastRef = React.useRef<HTMLSpanElement>(null);
  const targetRef = React.useRef<Element | null>(null);
  const props = {
    children,
    autoFocus,
    disabled,
    autoFocusSelector,
    firstFocusableSelector,
    lastFocusableSelector,
    tabIndex,
  };

  const computedSelector = (selector: string) =>
    `:not(.u-hidden-focusable):not([data-u-hidden-focusable="true"])${selector}`;

  const setAutoFocus = (target: Element) => {
    const autoFocusEl =
      getFirstFocusableElement(target, `[autofocus]${computedSelector(autoFocusSelector)}`) ??
      getFirstFocusableElement(
        target,
        `[data-u-autofocus='true']${computedSelector(autoFocusSelector)}`
      );
    let focusable: Element | null = autoFocusEl;
    if (autoFocus && !focusable) {
      focusable = getFirstFocusableElement(target, computedSelector(firstFocusableSelector));
    }
    (focusable as HTMLElement | null)?.focus?.();
  };

  React.useImperativeHandle(
    ref,
    () => ({
      props,
      getInk: () => firstRef.current,
      getTarget: () => targetRef.current,
    }),
    [
      autoFocus,
      autoFocusSelector,
      children,
      disabled,
      firstFocusableSelector,
      lastFocusableSelector,
      tabIndex,
    ]
  );

  useMountEffect(() => {
    if (disabled) return;
    targetRef.current = firstRef.current?.parentElement ?? null;
    if (targetRef.current) setAutoFocus(targetRef.current);
  });

  const onFirstHiddenFocus = (event: React.FocusEvent<HTMLSpanElement>) => {
    const target = firstRef.current?.parentElement;
    if (!target) return;
    const related = event.relatedTarget;
    const focusable =
      getFocusTrapBoundary(target, related, lastRef.current, "first") === "first"
        ? getFirstFocusableElement(target, computedSelector(firstFocusableSelector))
        : getLastFocusableElement(target, computedSelector(lastFocusableSelector));
    (focusable as HTMLElement | null)?.focus?.();
  };

  const onLastHiddenFocus = (event: React.FocusEvent<HTMLSpanElement>) => {
    const target = lastRef.current?.parentElement;
    if (!target) return;
    const related = event.relatedTarget;
    const focusable =
      getFocusTrapBoundary(target, related, firstRef.current, "last") === "last"
        ? getLastFocusableElement(target, computedSelector(lastFocusableSelector))
        : getFirstFocusableElement(target, computedSelector(firstFocusableSelector));
    (focusable as HTMLElement | null)?.focus?.();
  };

  return (
    <>
      <span
        ref={firstRef}
        className="u-hidden-accessible u-hidden-focusable"
        tabIndex={tabIndex}
        role="presentation"
        aria-hidden
        data-u-hidden-focusable="true"
        onFocus={onFirstHiddenFocus}
      />
      {children}
      <span
        ref={lastRef}
        className="u-hidden-accessible u-hidden-focusable"
        tabIndex={tabIndex}
        role="presentation"
        aria-hidden
        data-u-hidden-focusable="true"
        onFocus={onLastHiddenFocus}
      />
    </>
  );
});
FocusTrap.displayName = "FocusTrap";
