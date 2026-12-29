import * as React from "react";
import type { PassThrough, PassThroughOptions } from "@ultimate/react-core";

export interface UStepperPanelRenderProps {
  index: number;
  active: boolean;
  prevCallback: (event: React.SyntheticEvent) => void;
  nextCallback: (event: React.SyntheticEvent) => void;
}

export interface UStepperPanelHeaderTemplateProps {
  index: number;
  active: boolean;
  disabled: boolean;
  /** Put this on the header element: the content pane is labelled by it. */
  id: string;
  /** Id of the content pane this header controls. */
  ariaControls: string;
  /** Activates this step, honouring `linear` and `disabled`. */
  clickCallback: (event: React.SyntheticEvent) => void;
}

export interface UStepperPanelProps {
  /** Title of the step header. */
  header?: React.ReactNode;
  /**
   * Replaces the header button of this step. The replacement must be a focusable
   * tab (for example a `button`) carrying `role="tab"`, the provided `id` and
   * `ariaControls`, and `disabled`/`tabIndex={-1}` while `disabled` is true.
   */
  headerTemplate?: (props: UStepperPanelHeaderTemplateProps) => React.ReactNode;
  /** Whether this step is disabled. */
  disabled?: boolean;
  /** Attributes merged onto this step's sections. */
  pt?: PassThrough;
  /** Overrides the stepper's pass-through options for this panel. */
  ptOptions?: PassThroughOptions;
  /** Static content, or a render-prop function receiving `prevCallback`/`nextCallback` for validation-gated progression. */
  children?: React.ReactNode | ((props: UStepperPanelRenderProps) => React.ReactNode);
}

/**
 * Ultimate-owned adaptation of PrimeReact's `StepperPanel` marker
 * component (see `.vendor-extracted/react/stepperpanel/StepperPanel.js`).
 * Never rendered directly — `UStepper` reads each child's own props
 * (`header`/`disabled`) and renders its own header button + content pane,
 * matching real PrimeReact's own children-based composition.
 *
 * `children` may be a render-prop function receiving `prevCallback`/
 * `nextCallback` (mirrors real PrimeReact's own `StepperContent`
 * `template` component, which receives the same two callbacks) — this is
 * this capability's validation-gating hook point: a "Next" button rendered
 * via the render-prop form can withhold calling `nextCallback` until its
 * own step's content is valid.
 */
export const UStepperPanel: React.FC<UStepperPanelProps> = () => null;
UStepperPanel.displayName = "UStepperPanel";
