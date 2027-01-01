import { NgTemplateOutlet } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  contentChild,
  inject,
  input,
} from "@angular/core";
import { UBaseComponent, UBind, U_PARENT_INSTANCE } from "@ultimate/ng-core";
import { UStepper } from "./stepper";
import { injectStepContext } from "./step-item";
import { UStepList } from "./step-list";
import { UStepperSeparator } from "./stepper-separator";
import { stepperStyleModule } from "./stepper-style";

/** Context of the `#content` template that replaces a `u-step`'s header button. */
export interface UStepContentTemplateContext {
  /** Activates this step. */
  activateCallback: () => void;
  value: number | undefined;
  active: boolean;
  /** Generated header ID; apply it to the replacement element referenced by the panel's `aria-labelledby`. */
  id: string | undefined;
  /** Generated panel ID; apply it to the replacement element's `aria-controls`. */
  ariaControls: string | undefined;
  /** Whether the replacement header is disabled (render it non-focusable). */
  disabled: boolean;
}

/**
 * Ultimate-owned adaptation of PrimeNG's `Step` component (see
 * `.vendor-extracted/ng/stepper/stepper.ts`). A single step header
 * (number + title) inside `UStepList`; clicking it (when not disabled)
 * activates the matching `UStepPanel`. `linear` mode disables every
 * non-active step, matching real PrimeNG's own `isStepDisabled` on `Step`.
 */
@Component({
  standalone: true,
  selector: "u-step",
  imports: [NgTemplateOutlet, UBind, UStepperSeparator],
  template: `
    @if (contentTemplate(); as content) {
      <ng-container *ngTemplateOutlet="content; context: templateContext()"></ng-container>
    } @else {
      <button
        type="button"
        role="tab"
        [uBind]="ptm('header', ptParams())"
        [class]="cx('stepHeader')"
        [attr.id]="headerId()"
        [attr.aria-controls]="panelId()"
        [disabled]="isStepDisabled()"
        [attr.tabindex]="isStepDisabled() ? -1 : undefined"
        (click)="onStepClick()"
      >
        <span [uBind]="ptm('number', ptParams())" [class]="cx('stepNumber')">{{
          stepValue()
        }}</span>
        <span [uBind]="ptm('title', ptParams())" [class]="cx('stepTitle')"
          ><ng-content></ng-content
        ></span>
      </button>
    }
    @if (showSeparator()) {
      <u-stepper-separator />
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: U_PARENT_INSTANCE, useExisting: UStep }],
  hostDirectives: [UBind],
  host: {
    "[class]": "cx('stepRoot', { active: active(), disabled: isStepDisabled() })",
    role: "presentation",
    "[attr.aria-current]": "active() ? 'step' : null",
    "[attr.data-u-active]": "active()",
    "[attr.data-u-disabled]": "isStepDisabled()",
  },
})
export class UStep extends UBaseComponent {
  protected override readonly componentName = "stepper";
  protected override readonly styleModule = stepperStyleModule;

  private readonly pcStepper = inject(UStepper);
  private readonly stepList = inject(UStepList, { optional: true });
  protected readonly showSeparator = computed(() => {
    const steps = this.stepList?.steps();
    if (!steps) return false;
    const index = steps.indexOf(this);
    return index >= 0 && index < steps.length - 1;
  });
  private readonly bindDirective = inject(UBind, { self: true });

  /** Value of this step in horizontal mode; inside a UStepItem the item's value is used instead. */
  value = input<number | undefined>(undefined);
  protected readonly stepValue = injectStepContext(this.pcStepper, this.value).value;
  /** Whether this step is explicitly disabled. */
  disabled = input(false, { transform: booleanAttribute });

  protected readonly contentTemplate = contentChild<TemplateRef<UStepContentTemplateContext>>(
    "content",
    { descendants: false }
  );

  protected readonly active = computed(() => {
    const v = this.stepValue();
    return v !== undefined && this.pcStepper.isStepActive(v);
  });
  protected readonly isStepDisabled = computed(
    () =>
      this.stepValue() === undefined ||
      (!this.active() && (this.pcStepper.linear() || this.disabled()))
  );

  private readonly activateCallback = (): void => this.onStepClick();
  protected readonly templateContext = computed<UStepContentTemplateContext>(() => ({
    activateCallback: this.activateCallback,
    value: this.stepValue(),
    active: this.active(),
    id: this.headerId(),
    ariaControls: this.panelId(),
    disabled: this.isStepDisabled(),
  }));
  protected readonly headerId = computed(() => this.pcStepper.headerIdFor(this.stepValue()));
  protected readonly panelId = computed(() => this.pcStepper.panelIdFor(this.stepValue()));
  protected readonly ptParams = computed(() => ({
    context: { active: this.active(), disabled: this.isStepDisabled() },
  }));

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"], this.ptParams()));
  }

  protected onStepClick(): void {
    const v = this.stepValue();
    if (v !== undefined && !this.isStepDisabled()) this.pcStepper.updateValue(v);
  }
}
