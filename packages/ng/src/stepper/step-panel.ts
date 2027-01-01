import { NgTemplateOutlet } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  effect,
  inject,
  input,
  linkedSignal,
  OnDestroy,
  TemplateRef,
  untracked,
  ViewEncapsulation,
} from "@angular/core";
import { UBaseComponent, UBind, U_PARENT_INSTANCE } from "@ultimate/ng-core";
import { createMotion, type MotionInstance } from "@ultimate/uix-motion";
import { injectStepContext } from "./step-item";
import { UStepper } from "./stepper";
import { stepperStyleModule } from "./stepper-style";
import { UStepperSeparator } from "./stepper-separator";

export interface UStepPanelContentTemplateContext {
  activateCallback: (value: number) => void;
  value: number | undefined;
  active: boolean;
}

/**
 * Panel linked to a `UStep` by their `value`. Its first `#content` template
 * receives the activation callback, panel value, and active state. Vertical
 * panels use the shared collapsible motion. The consumer owns form validation
 * before it calls the activation callback.
 */
@Component({
  standalone: true,
  selector: "u-step-panel",
  exportAs: "uStepPanel",
  imports: [NgTemplateOutlet, UBind, UStepperSeparator],
  template: `
    <div [uBind]="ptm('contentWrapper')" [class]="cx('stepPanelContentWrapper')">
      @if (showSeparator()) {
        <u-stepper-separator></u-stepper-separator>
      }
      <div [uBind]="ptm('content')" [class]="cx('stepPanelContent')">
        @if (contentTemplate(); as content) {
          <ng-container *ngTemplateOutlet="content; context: templateContext()"></ng-container>
        } @else {
          <ng-content></ng-content>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: U_PARENT_INSTANCE, useExisting: UStepPanel }],
  hostDirectives: [UBind],
  host: {
    "[class]": "cx('stepPanelRoot')",
    role: "tabpanel",
    "[attr.id]": "panelId()",
    "[attr.aria-labelledby]": "headerId()",
    "[attr.data-u-active]": "active()",
    "[hidden]": "!active() && !leaving()",
  },
})
export class UStepPanel extends UBaseComponent implements OnDestroy {
  protected override readonly componentName = "stepper";
  protected override readonly styleModule = stepperStyleModule;

  private readonly pcStepper = inject(UStepper);
  private readonly bindDirective = inject(UBind, { self: true });

  /** Value of this panel in horizontal mode; inside a UStepItem the item's value is used instead. */
  value = input<number | undefined>(undefined);
  private readonly stepContext = injectStepContext(this.pcStepper, this.value);
  private readonly pcStepItem = this.stepContext.item;
  protected readonly panelValue = this.stepContext.value;

  protected readonly contentTemplate = contentChild<TemplateRef<UStepPanelContentTemplateContext>>(
    "content",
    { descendants: false }
  );

  protected readonly active = computed(() => {
    const value = this.panelValue();
    return value !== undefined && this.pcStepper.isStepActive(value);
  });
  private readonly activateCallback = (value: number): void => this.activate(value);
  protected readonly templateContext = computed<UStepPanelContentTemplateContext>(() => ({
    activateCallback: this.activateCallback,
    value: this.panelValue(),
    active: this.active(),
  }));
  protected readonly headerId = computed(() => this.pcStepper.headerIdFor(this.panelValue()));
  protected readonly panelId = computed(() => this.pcStepper.panelIdFor(this.panelValue()));

  /** Vertical panels draw the connector to the next step, like PrimeNG; the last step has none. */
  protected readonly showSeparator = computed(
    () => !!this.pcStepItem && this.pcStepper.lastStepItem() !== this.pcStepItem
  );

  /** A vertical panel stays shown while it collapses. */
  protected readonly leaving = linkedSignal<boolean, boolean>({
    source: () => this.active(),
    computation: (active, previous) => !!this.pcStepItem && !active && previous?.source === true,
  });

  private motion?: MotionInstance;
  private wasActive?: boolean;
  private motionGeneration = 0;

  constructor() {
    super();
    effect(() => {
      const active = this.active();
      this.leaving();
      untracked(() => this.runMotion(active));
    });
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }

  ngOnDestroy(): void {
    this.motionGeneration++;
    this.motion?.cancel();
  }

  /** Programmatically activates a given step value from this panel's projected content. */
  activate(value: number): void {
    this.pcStepper.updateValue(value);
  }

  private runMotion(active: boolean): void {
    const wasActive = this.wasActive;
    this.wasActive = active;
    if (!this.pcStepItem || wasActive === undefined || wasActive === active) return;
    const generation = ++this.motionGeneration;
    if (this.$unstyled()) {
      this.leaving.set(false);
      return;
    }
    const options = {
      ...this.ptm("motion"),
      ...this.pcStepper.ptm("motion"),
      ...this.pcStepper.motionOptions(),
    };
    options.name ??= "u-collapsible";
    if (this.motion) this.motion.update(this.el.nativeElement, options);
    else this.motion = createMotion(this.el.nativeElement, options);
    if (active) {
      void this.motion.enter();
    } else {
      void this.motion.leave().then(() => {
        if (generation === this.motionGeneration && !this.active()) this.leaving.set(false);
      });
    }
  }
}
