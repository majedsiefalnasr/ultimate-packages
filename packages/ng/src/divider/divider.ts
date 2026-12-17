import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
} from "@angular/core";
import { UBaseComponent, UBind } from "@ultimate/ng-core";
import { dividerRootStyle, dividerStyleModule } from "./divider-style";

/**
 * Ultimate-owned adaptation of PrimeNG's `Divider` component (see
 * `.vendor-extracted/ng/divider/divider.ts`). Separates content with a
 * horizontal or vertical rule, with an optional projected label centered
 * on the rule — matching real source's own `layout`/`type`/`align`
 * structural shape.
 *
 */
@Component({
  standalone: true,
  selector: "u-divider",
  imports: [UBind],
  template: `
    <div [uBind]="ptm('content')" [class]="cx('content')">
      <ng-content></ng-content>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    "[class]": "cx('root', { layout: layout(), type: type(), align: align() })",
    "[style]": "rootStyle()",
    "[attr.data-p]": "dataP()",
    "[attr.aria-orientation]": "layout()",
    role: "separator",
  },
  hostDirectives: [UBind],
})
export class UDivider extends UBaseComponent {
  protected override readonly componentName = "divider";
  protected override readonly styleModule = dividerStyleModule;

  /** Specifies the orientation. */
  layout = input<"horizontal" | "vertical">("horizontal");
  /** Border style of the rule. */
  type = input<"solid" | "dashed" | "dotted">("solid");
  /** Position of the content along the rule. */
  align = input<"left" | "center" | "right" | "top" | "bottom">();

  private readonly bindDirective = inject(UBind, { self: true });

  protected readonly rootStyle = computed(() => dividerRootStyle(this.layout(), this.align()));
  protected readonly dataP = computed(
    () => [this.align(), this.layout(), this.type()].filter(Boolean).join(" ") || null
  );

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }
}
