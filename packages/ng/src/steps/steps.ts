import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  ViewEncapsulation,
  booleanAttribute,
  input,
  inject,
  numberAttribute,
  output,
  signal,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { ActivatedRoute, Router, RouterModule } from "@angular/router";
import { UBaseComponent, type UMenuItem } from "@ultimate/ng-core";
import { stepsStyleModule } from "./steps-style";

export interface UStepsItem extends UMenuItem {
  /** Extra class on the step's list item. */
  styleClass?: string;
  /** Inline style on the step's list item. */
  style?: Record<string, string> | null;
}

/**
 * Ultimate-owned adaptation of PrimeNG's `Steps` component (see
 * `.vendor-extracted/ng/steps/steps.ts`). Renders a linear, read-only-by-
 * default step *indicator* for a wizard workflow — distinct from
 * `UStepper`, which is an interactive, content-switching component.
 *
 * Real PrimeNG's `Steps` (`extends BaseComponent`, no import of
 * `primeng/menu`) is a standalone, independent component driven by a flat
 * `MenuItem[]` model and an `activeIndex`, not a composition of `Menu`.
 * This adaptation follows that same independent shape.
 */
@Component({
  standalone: true,
  selector: "u-steps",
  imports: [NgTemplateOutlet, RouterModule],
  template: `
    <nav [class]="classNames(cx('root'), styleClass())" [style]="style()">
      <ol [class]="cx('list')" (keydown)="onKeydown($event)" (focusout)="onFocusOut($event)">
        @for (item of model(); track item.label; let i = $index) {
          @if (item.visible !== false) {
            <li
              [class]="classNames(cx('item', itemParams(item, i)), item.styleClass)"
              [style]="item.style"
              [attr.aria-current]="i === currentIndex() ? 'step' : null"
            >
              @if (item.routerLink && !readonly() && !item.disabled) {
                <a
                  [routerLink]="item.routerLink"
                  [target]="item.target"
                  [class]="cx('itemLink')"
                  [attr.tabindex]="i === tabStop() ? 0 : -1"
                  [attr.aria-disabled]="isItemDisabled(item, i)"
                  (focus)="focusedIndex.set(i)"
                  (click)="onItemClick($event, item, i)"
                >
                  <ng-container
                    [ngTemplateOutlet]="linkContent"
                    [ngTemplateOutletContext]="{ $implicit: item, i }"
                  />
                </a>
              } @else {
                <a
                  [attr.href]="item.url ?? '#'"
                  [target]="item.target"
                  [class]="cx('itemLink')"
                  [attr.tabindex]="i === tabStop() ? 0 : -1"
                  [attr.aria-disabled]="isItemDisabled(item, i)"
                  (focus)="focusedIndex.set(i)"
                  (click)="onItemClick($event, item, i)"
                >
                  <ng-container
                    [ngTemplateOutlet]="linkContent"
                    [ngTemplateOutletContext]="{ $implicit: item, i }"
                  />
                </a>
              }
            </li>
          }
        }
      </ol>
    </nav>
    <ng-template #linkContent let-item let-i="i">
      <span [class]="cx('itemNumber')">{{ i + 1 }}</span>
      @if (item.label) {
        <span [class]="cx('itemLabel')">{{ item.label }}</span>
      }
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class USteps extends UBaseComponent {
  protected override readonly componentName = "steps";
  protected override readonly styleModule = stepsStyleModule;

  private readonly elementRef = inject(ElementRef<HTMLElement>);

  private readonly router = inject(Router, { optional: true });
  private readonly route = inject(ActivatedRoute, { optional: true });

  /** An array of menu items. */
  model = input<UStepsItem[]>([]);
  /** Class added to the root element. */
  styleClass = input<string | undefined>();
  /** Inline style of the root element. */
  style = input<Record<string, string> | null | undefined>();
  /** Index of the active item. */
  activeIndex = input(0, { transform: numberAttribute });
  /** Whether the items are clickable or not. */
  readonly = input(true, { transform: booleanAttribute });

  /** Callback to invoke when the new step is selected. */
  onSelect = output<{ originalEvent: MouseEvent; item: UMenuItem; index: number }>();

  /** Model index of the step that last received focus, while focus stays in the list. */
  protected readonly focusedIndex = signal<number | null>(null);

  private readonly visibleSteps = computed(() =>
    this.model()
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => item.visible !== false)
  );

  /** A matching route takes precedence over a plain step at activeIndex. */
  protected readonly currentIndex = computed(() => {
    const router = this.router;
    const fallback = this.activeIndex();
    if (!router) return fallback;
    // Re-evaluate route matches when the router finishes navigating.
    router.lastSuccessfulNavigation();
    let match = -1;
    let longest = -1;
    for (const { item, index } of this.visibleSteps()) {
      if (!item.routerLink) continue;
      const commands = Array.isArray(item.routerLink) ? item.routerLink : [item.routerLink];
      const tree = router.createUrlTree(commands, { relativeTo: this.route });
      const length = tree.toString().length;
      if (length > longest && router.isActive(tree, false)) {
        match = index;
        longest = length;
      }
    }
    return match >= 0 || this.model()[fallback]?.routerLink ? match : fallback;
  });

  protected classNames(...parts: unknown[]): string {
    return parts.filter(Boolean).join(" ");
  }

  protected itemParams(item: UMenuItem, index: number) {
    return { active: index === this.currentIndex(), disabled: this.isItemDisabled(item, index) };
  }

  protected isItemDisabled(item: UMenuItem, index: number): boolean {
    return !!item.disabled || (this.readonly() && index !== this.currentIndex());
  }

  /** One tab stop: the focused step, else the active one, else the first enabled one. */
  protected readonly tabStop = computed(() => {
    const enabled = this.visibleSteps().filter(
      ({ item, index }) => !this.isItemDisabled(item, index)
    );
    return (
      enabled.find(({ index }) => index === this.focusedIndex()) ??
      enabled.find(({ index }) => index === this.currentIndex()) ??
      enabled[0]
    )?.index;
  });

  protected onFocusOut(event: FocusEvent): void {
    const list = event.currentTarget as HTMLElement;
    if (!list.contains(event.relatedTarget as Node | null)) {
      this.focusedIndex.set(null);
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    const links = Array.from<HTMLElement>(this.elementRef.nativeElement.querySelectorAll("a"));
    if (links.length === 0) {
      return;
    }
    const rendered = this.visibleSteps();
    const isEnabled = (position: number) =>
      !this.isItemDisabled(rendered[position].item, rendered[position].index);
    const currentIndex = links.indexOf(document.activeElement as HTMLElement);

    let targetIndex: number | undefined;
    switch (event.code) {
      case "ArrowRight":
        for (let i = currentIndex + 1; i < links.length; i++) {
          if (isEnabled(i)) {
            targetIndex = i;
            break;
          }
        }
        break;
      case "ArrowLeft":
        for (let i = currentIndex - 1; i >= 0; i--) {
          if (isEnabled(i)) {
            targetIndex = i;
            break;
          }
        }
        break;
      case "Home":
        targetIndex = links.findIndex((_, i) => isEnabled(i));
        break;
      case "End":
        for (let i = links.length - 1; i >= 0; i--) {
          if (isEnabled(i)) {
            targetIndex = i;
            break;
          }
        }
        break;
      case "Space": {
        const link = links[currentIndex];
        if (link) {
          event.preventDefault();
          link.click();
        }
        return;
      }
      default:
        return;
    }

    event.preventDefault();
    if (targetIndex !== undefined && targetIndex >= 0) {
      links[targetIndex].focus();
    }
  }

  protected onItemClick(event: MouseEvent, item: UMenuItem, index: number): void {
    if (this.readonly() || item.disabled) {
      event.preventDefault();
      return;
    }
    this.onSelect.emit({ originalEvent: event, item, index });
    if (item.command) {
      item.command({ originalEvent: event, item, index });
    }
    if (!item.url && !item.routerLink) {
      event.preventDefault();
    }
  }
}
