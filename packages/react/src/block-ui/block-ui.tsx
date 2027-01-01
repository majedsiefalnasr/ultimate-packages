import * as React from "react";
import { createPortal } from "react-dom";
import {
  Z_INDEX_BUCKETS,
  createPassThrough,
  useComponentBase,
  useMergeProps,
  useScrollLock,
  useZIndex,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { blockUiStyleModule } from "./block-ui-style";

/** Longest wait for the leave animation before the mask is removed anyway (PrimeVue's 300 ms). */
const LEAVE_FALLBACK_MS = 300;

/** The imperative handle of `UBlockUI` (PrimeReact's `BlockUI` ref API). */
export interface UBlockUIHandle {
  /** Shows the mask. */
  block: () => void;
  /** Hides the mask once its leave animation has finished. */
  unblock: () => void;
  /** The root element. */
  getElement: () => HTMLDivElement | null;
}

export interface UBlockUIProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  blocked?: boolean;
  autoZIndex?: boolean;
  /** Replaces the modal/overlay base (1100 / 1000) when set, as in PrimeReact. */
  baseZIndex?: number;
  fullScreen?: boolean;
  /** Content rendered inside the mask; PrimeReact calls this `template`. */
  template?: React.ReactNode | ((props: UBlockUIProps) => React.ReactNode);
  onBlocked?: () => void;
  onUnblocked?: () => void;
  children?: React.ReactNode;
  /** Renders without Ultimate's classes and styles. */
  unstyled?: boolean;
  /** Pass-through attributes per section: `root`, `mask`. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

let instanceCount = 0;

function hasAnimation(element: HTMLElement): boolean {
  return parseFloat(getComputedStyle(element).animationDuration || "0") > 0;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `BlockUI` component (real
 * source: `components/lib/blockui/BlockUI.js`). `blocked` is a plain
 * visibility-toggle prop, not a form control. Renders a mask over its own
 * children; the `target` "block another element" mode is excluded (PrimeReact
 * has none either).
 *
 * The ref is the imperative handle `{ block, unblock, getElement }`. Native
 * attributes (`id`, `data-*`, `aria-*`) and `className`/`style` go to the
 * root; in PrimeReact `className`/`style` go to the mask and the root takes
 * `containerClassName`/`containerStyle`. The leave animation delays removal;
 * a 300 ms timer removes the mask if `animationend` never fires.
 *
 * As in PrimeReact, a full-screen mask is rendered in a portal on `body`, so
 * no ancestor can constrain it; the server and the hydration pass render it in
 * place. When `fullScreen` is set it also locks body scroll, blurs the focused element and restores focus on
 * unblock.
 */
export const UBlockUI = React.forwardRef<UBlockUIHandle, UBlockUIProps>(
  function UBlockUI(props, ref) {
    const {
      blocked = false,
      autoZIndex = true,
      baseZIndex = 0,
      fullScreen = false,
      template,
      onBlocked,
      onUnblocked,
      children,
      className,
      unstyled,
      pt,
      ptOptions,
      ...rest
    } = props;
    const { cx } = useComponentBase({
      componentName: "block-ui",
      styleModule: blockUiStyleModule,
      unstyled,
    });
    const { ptm } = createPassThrough("blockui", { props: { pt, ptOptions } });
    const mergeProps = useMergeProps();
    const { register, unregister } = useScrollLock();
    const { set: setZIndex, clear: clearZIndex } = useZIndex();

    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const maskRef = React.useRef<HTMLDivElement | null>(null);
    const lockIdRef = React.useRef(`u-block-ui-${++instanceCount}`);
    const blockedRef = React.useRef(false);
    const lockedRef = React.useRef(false);
    const unblockPendingRef = React.useRef(false);
    const activeElementRef = React.useRef<HTMLElement | null>(null);
    const leaveTimerRef = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const stopListeningRef = React.useRef<(() => void) | undefined>(undefined);
    const callbacksRef = React.useRef({ onBlocked, onUnblocked });
    callbacksRef.current = { onBlocked, onUnblocked };
    const fullScreenRef = React.useRef(fullScreen);
    fullScreenRef.current = fullScreen;

    const [isBlocked, setIsBlocked] = React.useState(blocked);
    const [visible, setVisible] = React.useState(blocked);
    const [leaving, setLeaving] = React.useState(false);
    // A portal has no server output, so the mask moves to `body` after mount.
    const [mounted, setMounted] = React.useState(false);
    React.useEffect(() => setMounted(true), []);
    const inBody = fullScreen && mounted;

    const clearLeave = React.useCallback(() => {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = undefined;
      stopListeningRef.current?.();
      stopListeningRef.current = undefined;
    }, []);

    const releaseLock = React.useCallback(() => {
      if (lockedRef.current) {
        unregister(lockIdRef.current);
        lockedRef.current = false;
        activeElementRef.current?.focus();
        activeElementRef.current = null;
      }
    }, [unregister]);

    const block = React.useCallback(() => {
      if (blockedRef.current) return;
      blockedRef.current = true;
      unblockPendingRef.current = false;
      clearLeave();
      setIsBlocked(true);
      setVisible(true);
      setLeaving(false);
      if (fullScreenRef.current) {
        register(lockIdRef.current);
        lockedRef.current = true;
        activeElementRef.current = document.activeElement as HTMLElement | null;
        activeElementRef.current?.blur();
      }
      callbacksRef.current.onBlocked?.();
    }, [clearLeave, register]);

    const unblock = React.useCallback(() => {
      if (!blockedRef.current) return;
      blockedRef.current = false;
      setIsBlocked(false);
      releaseLock();
      setLeaving(true);
      unblockPendingRef.current = true;
    }, [releaseLock]);

    React.useImperativeHandle(ref, () => ({ block, unblock, getElement: () => rootRef.current }), [
      block,
      unblock,
    ]);

    // The `blocked` prop drives block()/unblock().
    React.useEffect(() => {
      if (blocked) block();
      else unblock();
    }, [blocked, block, unblock]);

    // Layer the mask. The element is captured because the ref is null by the time
    // the cleanup runs after the mask unmounts.
    React.useLayoutEffect(() => {
      const mask = maskRef.current;
      if (!visible || !mask || !autoZIndex) return;
      const key = fullScreen ? "modal" : "overlay";
      setZIndex(key, mask, baseZIndex || Z_INDEX_BUCKETS[key]);
      return () => clearZIndex(mask);
    }, [visible, autoZIndex, baseZIndex, fullScreen, inBody, setZIndex, clearZIndex]);

    // Run the leave animation, then remove the mask.
    React.useEffect(() => {
      if (!leaving) return;
      const mask = maskRef.current;
      const remove = (event?: Event) => {
        // Ignore a bubbled `animationend` from animated mask content.
        if (event && event.target !== mask) return;
        clearLeave();
        setLeaving(false);
        setVisible(false);
      };
      if (!mask || !hasAnimation(mask)) {
        remove();
        return;
      }
      mask.addEventListener("animationend", remove);
      stopListeningRef.current = () => mask.removeEventListener("animationend", remove);
      leaveTimerRef.current = setTimeout(() => remove(), LEAVE_FALLBACK_MS);
      return clearLeave;
    }, [leaving, clearLeave]);

    // As in PrimeReact, report unblocked once the mask is gone.
    React.useEffect(() => {
      if (visible || !unblockPendingRef.current) return;
      unblockPendingRef.current = false;
      callbacksRef.current.onUnblocked?.();
    }, [visible]);

    React.useEffect(
      () => () => {
        clearLeave();
        releaseLock();
        blockedRef.current = false;
      },
      [clearLeave, releaseLock]
    );

    const content = typeof template === "function" ? template(props) : template;
    const mask = visible && (
      <div
        {...mergeProps(
          { ref: maskRef, className: cx("mask", { fullScreen, leaving }) },
          ptm("mask")
        )}
      >
        {content}
      </div>
    );

    return (
      <div
        {...mergeProps(
          {
            ref: rootRef,
            "aria-busy": isBlocked,
            className: [cx("root"), className].filter(Boolean).join(" "),
          },
          rest,
          ptm("root")
        )}
      >
        {children}
        {inBody ? createPortal(mask, document.body) : mask}
      </div>
    );
  }
);
