import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
  type Signal,
} from "@angular/core";
import { UBaseComponent, UBind, U_PARENT_INSTANCE } from "@ultimate/ng-core";
import { UStepper } from "./stepper";
import { stepperStyleModule } from "./stepper-style";

/**
 * Ultimate-owned adaptation of PrimeNG's `StepItem` component (see
 * `.vendor-extracted/ng/stepper/stepper.ts`). Groups one `UStep` with its
 * corresponding `UStepPanel` for the vertical-orientation layout (a
 * `UStep`/`UStepPanel` pair rendered together per step, rather than all
 * headers in one `UStepList` and all panels in one `UStepPanels`).
 */
@Component({
  standalone: true,
  selector: "u-step-item",
  template: `<ng-content></ng-content>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: U_PARENT_INSTANCE, useExisting: UStepItem }],
  hostDirectives: [UBind],
  host: {
    "[class]": "cx('stepItemRoot', { active: isActive() })",
    "[attr.data-u-active]": "isActive()",
  },
})
export class UStepItem extends UBaseComponent {
  protected override readonly componentName = "stepper";
  protected override readonly styleModule = stepperStyleModule;

  private readonly pcStepper = inject(UStepper);
  /** The stepper that owns this item; lets a parent skip items of nested steppers. */
  readonly owningStepper = this.pcStepper;
  private readonly bindDirective = inject(UBind, { self: true });

  /** Value of this step item. */
  value = input.required<number>();

  protected readonly isActive = computed(() => this.pcStepper.value() === this.value());

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }
}

/** A nested stepper must ignore any step item belonging to its parent. */
export function injectStepContext(stepper: UStepper, value: Signal<number | undefined>) {
  const parent = inject(UStepItem, { optional: true });
  const item = parent?.owningStepper === stepper ? parent : null;
  return { item, value: item ? item.value : value };
}
