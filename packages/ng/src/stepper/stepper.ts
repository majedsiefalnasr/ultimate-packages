import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  contentChildren,
  inject,
  input,
  model,
} from "@angular/core";
import { UBaseComponent, UBind, U_PARENT_INSTANCE } from "@ultimate/ng-core";
import type { MotionOptions } from "@ultimate/uix-motion";
import { UStepItem } from "./step-item";
import { stepperStyleModule } from "./stepper-style";

/**
 * Ultimate-owned adaptation of PrimeNG's `Stepper` component (see
 * `.vendor-extracted/ng/stepper/stepper.ts`). Container/state-owner for
 * the Stepper family — descendant directives (`UStepList` → `UStepItem` →
 * `UStep`, `UStepPanels` → `UStepPanel`) resolve their nearest ancestor
 * `UStepper` via Angular DI (`inject(UStepper)`), matching real PrimeNG's
 * own `STEPPER_INSTANCE` injection-token pattern.
 *
 * Real PrimeNG's `stepper/` source directory is itself decomposed into 7
 * components — `Stepper`, `StepList`, `StepItem`, `Step`, `StepPanels`,
 * `StepPanel`, `StepperSeparator` (verified this task's Step 1,
 * `.vendor-extracted/ng/stepper/stepper.ts`) — not the single "Stepper +
 * StepperPanel" entry this task's binding description assumed (that shape
 * describes PrimeReact's real decomposition, not PrimeNG's). This
 * adaptation follows the real, verified Angular source shape, same
 * finding/resolution as this same task's `UTabs` family.
 *
 * `linear` gating (a disabled non-active step cannot be activated by
 * click) is `UStep`'s own responsibility, matching real PrimeNG's
 * `isStepDisabled` on `Step`, not `Stepper` itself.
 */
@Component({
  standalone: true,
  selector: "u-stepper",
  template: `<ng-content></ng-content>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: U_PARENT_INSTANCE, useExisting: UStepper }],
  hostDirectives: [UBind],
  host: {
    "[class]": "cx('stepperRoot')",
    role: "tablist",
  },
})
export class UStepper extends UBaseComponent {
  protected override readonly componentName = "stepper";
  protected override readonly styleModule = stepperStyleModule;

  private readonly bindDirective = inject(UBind, { self: true });

  /** Active step's value. */
  value = model<number | undefined>(undefined);
  /** When enabled, prevents activating a step ahead of the active one without going through the ones in between. */
  linear = input(false, { transform: booleanAttribute });
  /** Vertical panel transitions. Explicit options take precedence over pt.motion. */
  motionOptions = input<MotionOptions | undefined>(undefined);

  /** Vertical step items, in template order. */
  private readonly stepItems = contentChildren(UStepItem, { descendants: true });
  /** The last vertical step item; its panel draws no separator. */
  readonly lastStepItem = computed(() =>
    this.stepItems()
      .filter((item) => item.owningStepper === this)
      .at(-1)
  );

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }

  /** Header tab ID for a step value; UStep and UStepPanel share it so their ARIA links match. */
  headerIdFor(value: number | undefined): string | undefined {
    return value === undefined ? undefined : `${this.$attrSelector}_step_${value}`;
  }

  /** Panel ID for a step value; UStep and UStepPanel share it so their ARIA links match. */
  panelIdFor(value: number | undefined): string | undefined {
    return value === undefined ? undefined : `${this.$attrSelector}_steppanel_${value}`;
  }

  /** Programmatically activates a step by value — mirrors real PrimeNG's `updateValue`. */
  updateValue(value: number): void {
    this.value.set(value);
  }

  /** Whether the given step value is the active one. */
  isStepActive(value: number): boolean {
    return this.value() === value;
  }
}
