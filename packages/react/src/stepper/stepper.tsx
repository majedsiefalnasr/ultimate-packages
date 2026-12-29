import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { createMotion, type MotionOptions } from "@ultimate/uix-motion";
import { stepperStyleModule } from "./stepper-style";
import { UStepperPanel, type UStepperPanelProps } from "./stepper-panel";

export interface UStepperProps {
  /** Active step index. */
  activeStep?: number;
  /** When enabled, prevents activating a step ahead of the active one. */
  linear?: boolean;
  /** `horizontal` puts all headers in one row; `vertical` stacks each header with its content. */
  orientation?: "horizontal" | "vertical";
  /** Where the title sits around the step number (horizontal orientation). */
  headerPosition?: "top" | "right" | "bottom" | "left";
  /** Callback invoked when the active step changes. */
  onChangeStep?: (event: {
    originalEvent: React.SyntheticEvent | undefined;
    index: number;
  }) => void;
  children?: React.ReactNode;
  className?: string;
  /** Removes the component classes and styles. */
  unstyled?: boolean;
  /** Attributes merged onto the component's sections. */
  pt?: PassThrough;
  /** Controls how `pt` is merged. */
  ptOptions?: PassThroughOptions;
}

interface StepContentProps {
  active: boolean;
  animate: boolean;
  motionOptions?: MotionOptions;
  elementProps: React.HTMLAttributes<HTMLDivElement>;
  children: React.ReactNode;
}

/** A step's content pane. With `animate` it stays shown while it collapses. */
function StepContent({ active, animate, motionOptions, elementProps, children }: StepContentProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [previousActive, setPreviousActive] = React.useState(active);
  const motionRef = React.useRef<ReturnType<typeof createMotion> | undefined>(undefined);
  const motionOptionsRef = React.useRef(motionOptions);
  motionOptionsRef.current = motionOptions;
  const generationRef = React.useRef(0);
  const [phase, setPhase] = React.useState<"enter" | "leave" | null>(null);

  if (previousActive !== active) {
    setPreviousActive(active);
    setPhase(animate ? (active ? "enter" : "leave") : null);
  } else if (!animate && phase !== null) {
    setPhase(null);
  }

  React.useEffect(() => {
    const generation = ++generationRef.current;
    if (!phase || !animate || !ref.current) {
      motionRef.current?.cancel();
      motionRef.current = undefined;
      return;
    }
    const motion = createMotion(ref.current, {
      ...motionOptionsRef.current,
      name: "u-collapsible",
    });
    motionRef.current = motion;
    void (phase === "enter" ? motion.enter() : motion.leave()).then(() => {
      if (generation === generationRef.current) {
        motionRef.current = undefined;
        setPhase(null);
      }
    });
    return () => {
      if (generation === generationRef.current) generationRef.current++;
      motion.cancel();
    };
  }, [active, animate, phase]);

  return (
    <div {...elementProps} ref={ref} hidden={!active && phase !== "leave"}>
      {children}
    </div>
  );
}

/**
 * Ultimate-owned adaptation of PrimeReact's `Stepper` component (see
 * `.vendor-extracted/react/stepper/Stepper.js`). Real PrimeReact's own
 * decomposition for this capability is `Stepper` + `StepperPanel`
 * (verified this task's Step 1) — `Stepper` reads each `StepperPanel`
 * child's own `header`/`disabled` props and renders headers + content
 * panes itself; `StepperPanel` is a thin marker, matching real source's
 * own `isStep`/`getStepProp` children-introspection pattern.
 *
 * `linear` blocks every header click (PrimeReact's own `onItemClick`: preventDefault and
 * return) and gates each non-active step's header as disabled; validation-gating for
 * progression is the host's own responsibility via a `UStepperPanel`'s render-prop
 * children function receiving `nextCallback`.
 */
export const UStepper = React.forwardRef<HTMLDivElement, UStepperProps>(
  function UStepper(props, ref) {
    const {
      activeStep: activeStepProp = 0,
      linear = false,
      orientation = "horizontal",
      headerPosition = "right",
      onChangeStep,
      children,
      className,
      unstyled,
      pt,
      ptOptions,
    } = props;
    const { cx, isUnstyled } = useComponentBase({
      componentName: "stepper",
      styleModule: stepperStyleModule,
      unstyled,
    });
    const resolvedProps = {
      ...props,
      pt,
      ptOptions,
      orientation,
      headerPosition,
      linear,
      activeStep: activeStepProp,
    };
    const { ptm } = createPassThrough("stepper", { props: resolvedProps });
    const mergeProps = useMergeProps();
    const id = React.useId();
    const [activeStepState, setActiveStepState] = React.useState(activeStepProp);

    React.useEffect(() => {
      setActiveStepState(activeStepProp);
    }, [activeStepProp]);

    const panels = React.Children.toArray(children).filter(
      (child): child is React.ReactElement<UStepperPanelProps> =>
        React.isValidElement(child) && child.type === UStepperPanel
    );
    const vertical = orientation === "vertical";

    const isStepActive = (index: number) => activeStepState === index;
    const isItemDisabled = (index: number) => linear && !isStepActive(index);

    const updateActiveStep = (event: React.SyntheticEvent | undefined, index: number) => {
      setActiveStepState(index);
      onChangeStep?.({ originalEvent: event, index });
    };

    const onHeaderClick = (event: React.SyntheticEvent, index: number) => {
      // In linear mode PrimeReact blocks every header click (preventDefault + early return);
      // non-linear mode treats a click on the already-active header as a no-op.
      if (linear) {
        event.preventDefault();
        return;
      }
      if (index === activeStepState) return;
      // A disabled panel must not activate even when a custom header calls clickCallback directly.
      if (panels[index]?.props.disabled) return;
      updateActiveStep(event, index);
    };

    const prevCallback = (event: React.SyntheticEvent, index: number) => {
      if (index !== 0) updateActiveStep(event, index - 1);
    };

    const nextCallback = (event: React.SyntheticEvent, index: number) => {
      if (index !== panels.length - 1) updateActiveStep(event, index + 1);
    };

    // One formula per ARIA id, shared by the header, the panel and their links.
    const headerIdFor = (index: number) => `${id}_${index}_header_action`;
    const panelIdFor = (index: number) => `${id}_${index}content`;

    // One source for a step's active and disabled state, shared by pt context, header and wrapper.
    const stepState = (index: number) => ({
      active: isStepActive(index),
      disabled: isItemDisabled(index) || !!panels[index]!.props.disabled,
    });

    // Step sections resolve from the Stepper's `pt.stepperpanel.*` and then from
    // the panel's own `pt`, as in PrimeReact.
    const stepPt = (key: string, index: number) => {
      const panel = panels[index]!;
      const { active, disabled } = stepState(index);
      const meta = {
        props: panel.props,
        parent: { props: resolvedProps },
        context: {
          index,
          count: panels.length,
          first: index === 0,
          last: index === panels.length - 1,
          active,
          highlighted: index < activeStepState,
          disabled,
        },
      };
      const panelPt = createPassThrough("stepperpanel", {
        props: { pt: panel.props.pt, ptOptions: panel.props.ptOptions ?? ptOptions },
      });
      return mergeProps(ptm(`stepperpanel.${key}`, meta), panelPt.ptm(key, meta));
    };

    const renderHeader = (index: number) => {
      const panel = panels[index]!;
      const { active, disabled } = stepState(index);
      const headerId = headerIdFor(index);
      const panelId = panelIdFor(index);
      if (panel.props.headerTemplate) {
        return panel.props.headerTemplate({
          index,
          active,
          disabled,
          id: headerId,
          ariaControls: panelId,
          clickCallback: (event) => onHeaderClick(event, index),
        });
      }
      return (
        <button
          {...mergeProps(
            {
              type: "button",
              id: headerId,
              role: "tab",
              "aria-controls": panelId,
              tabIndex: disabled ? -1 : undefined,
              className: cx("headerAction"),
              disabled,
              onClick: (event: React.MouseEvent) => onHeaderClick(event, index),
            },
            stepPt("action", index)
          )}
        >
          <span {...mergeProps({ className: cx("headerNumber") }, stepPt("number", index))}>
            {index + 1}
          </span>
          <span {...mergeProps({ className: cx("headerTitle") }, stepPt("title", index))}>
            {panel.props.header}
          </span>
        </button>
      );
    };

    const renderSeparator = (index: number) =>
      index !== panels.length - 1 && (
        <span
          {...mergeProps(
            { className: cx("separator"), "aria-hidden": true },
            stepPt("separator", index)
          )}
        />
      );

    const renderContent = (index: number) => {
      const panel = panels[index]!;
      if (typeof panel.props.children !== "function") return panel.props.children;
      return panel.props.children({
        index,
        active: isStepActive(index),
        prevCallback: (event) => prevCallback(event, index),
        nextCallback: (event) => nextCallback(event, index),
      });
    };

    const renderPanel = (index: number) => {
      const active = isStepActive(index);
      const elementProps = mergeProps(
        {
          id: panelIdFor(index),
          role: "tabpanel",
          "aria-labelledby": headerIdFor(index),
          className: cx("panel"),
          "data-u-hidden": !active,
        },
        mergeProps(stepPt("root", index), stepPt("content", index))
      );
      return (
        <StepContent
          key={index}
          active={active}
          animate={vertical && !isUnstyled}
          motionOptions={vertical ? (stepPt("transition", index) as MotionOptions) : undefined}
          elementProps={elementProps}
        >
          {vertical ? (
            <div
              {...mergeProps(
                { className: cx("contentWrapper") },
                stepPt("toggleableContent", index)
              )}
            >
              {renderSeparator(index)}
              <div className={cx("content")}>{renderContent(index)}</div>
            </div>
          ) : (
            renderContent(index)
          )}
        </StepContent>
      );
    };

    const headerState = (index: number) => {
      const { active, disabled } = stepState(index);
      return {
        className: cx("header", {
          active,
          disabled,
          position: vertical ? undefined : headerPosition,
        }),
        "data-u-active": active,
        "data-u-disabled": disabled,
        "aria-current": active ? ("step" as const) : undefined,
      };
    };

    return (
      <div
        {...mergeProps(
          {
            className:
              [cx("root", { orientation, linear }), className].filter(Boolean).join(" ") ||
              undefined,
          },
          { role: "tablist" },
          ptm("root")
        )}
        ref={ref}
      >
        {vertical ? (
          panels.map((_, index) => (
            <div
              key={index}
              {...mergeProps(
                {
                  className: cx("stepItem", { active: isStepActive(index) }),
                },
                stepPt("root", index),
                stepPt("panel", index)
              )}
            >
              <div {...mergeProps(headerState(index), stepPt("header", index))}>
                {renderHeader(index)}
              </div>
              {renderPanel(index)}
            </div>
          ))
        ) : (
          <>
            <ul {...mergeProps({ className: cx("nav") }, ptm("nav"))}>
              {panels.map((_, index) => (
                <li
                  key={index}
                  {...mergeProps(
                    { ...headerState(index), role: "presentation" },
                    stepPt("header", index)
                  )}
                >
                  {renderHeader(index)}
                  {renderSeparator(index)}
                </li>
              ))}
            </ul>
            <div {...mergeProps({ className: cx("panels") }, ptm("panelContainer"))}>
              {panels.map((_, index) => renderPanel(index))}
            </div>
          </>
        )}
      </div>
    );
  }
);
