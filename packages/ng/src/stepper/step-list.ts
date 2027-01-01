import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  contentChildren,
  forwardRef,
  inject,
} from "@angular/core";
import { UBaseComponent, UBind, U_PARENT_INSTANCE } from "@ultimate/ng-core";
import { UStep } from "./step";
import { stepperStyleModule } from "./stepper-style";

/** Projects the horizontal steps and tracks their order for separators. */
@Component({
  standalone: true,
  selector: "u-step-list",
  template: `<ng-content></ng-content>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: U_PARENT_INSTANCE, useExisting: UStepList }],
  hostDirectives: [UBind],
  host: {
    "[class]": "cx('stepListRoot')",
  },
})
export class UStepList extends UBaseComponent {
  protected override readonly componentName = "stepper";
  protected override readonly styleModule = stepperStyleModule;

  readonly steps = contentChildren<UStep>(forwardRef(() => UStep));
  private readonly bindDirective = inject(UBind, { self: true });

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }
}
