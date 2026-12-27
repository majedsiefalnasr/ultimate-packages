import {
  ChangeDetectionStrategy,
  Component,
  ChangeDetectorRef,
  DestroyRef,
  ElementRef,
  ViewEncapsulation,
  booleanAttribute,
  input,
  inject,
  numberAttribute,
  output,
  signal,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { NgTemplateOutlet } from "@angular/common";
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from "@angular/router";
import { UBaseComponent, type UMenuItem } from "@ultimate/ng-core";
import { filter } from "rxjs";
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
              [attr.aria-current]="isActive(item, i) ? 'step' : null"
            >
              @if (item.routerLink && !readonly() && !item.disabled) {
                <a
                  [routerLink]="item.routerLink"
                  [target]="item.target"
                  [class]="cx('itemLink')"
                  [attr.tabindex]="tabIndex(item, i)"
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
                  [attr.tabindex]="tabIndex(item, i)"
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

  constructor() {
    super();
    const cdr = inject(ChangeDetectorRef);
    this.router?.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef))
      )
      .subscribe(() => cdr.markForCheck());
  }

  protected classNames(...parts: unknown[]): string {
    return parts.filter(Boolean).join(" ");
  }

  /** A step with a `routerLink` follows the current route; the others follow `activeIndex`. */
  protected isActive(item: UMenuItem, index: number): boolean {
    if (item.routerLink && this.router) {
      const commands = Array.isArray(item.routerLink) ? item.routerLink : [item.routerLink];
      const tree = this.router.createUrlTree(commands, { relativeTo: this.route });
      return this.router.isActive(this.router.serializeUrl(tree), false);
    }
    return index === this.activeIndex();
  }

  protected itemParams(item: UMenuItem, index: number) {
    return { active: this.isActive(item, index), disabled: this.isItemDisabled(item, index) };
  }

  protected isItemDisabled(item: UMenuItem, index: number): boolean {
    return !!item.disabled || (this.readonly() && !this.isActive(item, index));
  }

  /** One tab stop: the focused step, else the active one, else the first enabled one. */
  protected tabIndex(item: UMenuItem, index: number): number {
    const enabled = this.model()
      .map((entry, i) => ({ entry, i }))
      .filter(({ entry, i }) => entry.visible !== false && !this.isItemDisabled(entry, i));
    const stop =
      enabled.find(({ i }) => i === this.focusedIndex()) ??
      enabled.find(({ entry, i }) => this.isActive(entry, i)) ??
      enabled[0];
    return !this.isItemDisabled(item, index) && stop?.i === index ? 0 : -1;
  }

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
    // `links` holds rendered items only; pair each with its model index so
    // `isItemDisabled` (which compares against `activeIndex`) stays correct.
    const rendered = this.model()
      .map((item, modelIndex) => ({ item, modelIndex }))
      .filter(({ item }) => item.visible !== false);
    const isEnabled = (index: number) =>
      !this.isItemDisabled(rendered[index].item, rendered[index].modelIndex);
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
    if (!item.url) {
      event.preventDefault();
    }
  }
}
