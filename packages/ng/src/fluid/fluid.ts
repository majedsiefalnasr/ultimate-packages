import { ChangeDetectionStrategy, Component, inject, ViewEncapsulation } from "@angular/core";
import { UBaseComponent, UBind, U_FLUID_ANCESTOR, U_PARENT_INSTANCE } from "@ultimate/ng-core";

const fluidStyleModule = {
  css: "",
  classes: { root: "u-fluid" },
};

/** A layout wrapper that marks descendant form controls as fluid. */
@Component({
  standalone: true,
  selector: "u-fluid",
  template: `<ng-content></ng-content>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    { provide: U_FLUID_ANCESTOR, useValue: true },
    { provide: U_PARENT_INSTANCE, useExisting: UFluid },
  ],
  host: {
    "[class]": "cx('root')",
  },
  hostDirectives: [UBind],
})
export class UFluid extends UBaseComponent {
  protected override readonly componentName = "fluid";
  protected override readonly styleModule = fluidStyleModule;

  private readonly bindDirective = inject(UBind, { self: true });

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }
}
