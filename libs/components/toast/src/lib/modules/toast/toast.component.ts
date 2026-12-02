import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EnvironmentInjector,
  EventEmitter,
  Input,
  NgZone,
  OnDestroy,
  OnInit,
  Output,
  ViewEncapsulation,
  inject,
  input,
} from '@angular/core';
import { SkyIdModule } from '@skyux/core';
import { SkyIconModule } from '@skyux/icon';
import { SkyThemeModule } from '@skyux/theme';

import { Subject, combineLatest } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { SkyToastResourcesModule } from '../shared/sky-toast-resources.module';

import { SkyToasterService } from './toaster.service';
import { SkyToastType } from './types/toast-type';

// The default theme doesn't define the auto-dismiss duration token.
const DEFAULT_AUTO_DISMISS_DURATION = 6000;
const SKY_TOAST_TYPE_DEFAULT = SkyToastType.Info;

/**
 * @internal
 */
@Component({
  selector: 'sky-toast',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    CommonModule,
    SkyIconModule,
    SkyIdModule,
    SkyThemeModule,
    SkyToastResourcesModule,
  ],
})
export class SkyToastComponent implements OnInit, OnDestroy {
  /**
   * Whether to automatically close the toast. Only close toasts
   * automatically if users can access the messages after the toasts close.
   */
  @Input()
  public autoClose: boolean | undefined;

  /**
   * The environment injector created for this toast's body component.
   * Destroyed in `ngOnDestroy` so that cleanup is deferred until after
   * the leave animation completes.
   */
  public readonly environmentInjector = input<EnvironmentInjector>();

  /**
   * The `SkyToastType` type for the toast to determine the color and icon to display.
   */
  @Input()
  public set toastType(value: SkyToastType | undefined) {
    this.toastTypeOrDefault = value ?? SKY_TOAST_TYPE_DEFAULT;
    this.#updateForToastType();
  }

  /**
   * Fires when the toast closes.
   */
  @Output()
  public closed = new EventEmitter<void>();

  public get isOpen(): boolean {
    return this.#isOpen;
  }

  public ariaLive = 'polite';
  public ariaRole: string | undefined;
  public classNames = '';
  public iconName = 'info';
  public toastTypeOrDefault: SkyToastType = SKY_TOAST_TYPE_DEFAULT;

  #autoCloseTimeoutId: unknown;
  #isOpen = false;
  #ngUnsubscribe = new Subject<void>();

  readonly #changeDetector = inject(ChangeDetectorRef);
  readonly #elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly #toasterService = inject(SkyToasterService, { optional: true });
  readonly #ngZone = inject(NgZone);

  public ngOnInit(): void {
    this.#isOpen = true;

    this.startAutoCloseTimer();

    if (this.#toasterService) {
      combineLatest([
        this.#toasterService.focusIn,
        this.#toasterService.mouseOver,
      ])
        .pipe(takeUntil(this.#ngUnsubscribe))
        .subscribe(([hasFocus, hasMouseOver]) => {
          if (hasFocus || hasMouseOver) {
            this.stopAutoCloseTimer();
          } else {
            this.startAutoCloseTimer();
          }
        });
    }

    this.#updateForToastType();
  }

  public ngOnDestroy(): void {
    this.#ngUnsubscribe.next();
    this.#ngUnsubscribe.complete();

    this.stopAutoCloseTimer();
    this.environmentInjector()?.destroy();
  }

  public close(): void {
    if (!this.#isOpen) {
      return;
    }

    this.stopAutoCloseTimer();

    this.#isOpen = false;
    this.closed.emit();
    this.closed.complete();
    this.#changeDetector.markForCheck();
  }

  public startAutoCloseTimer(): void {
    if (
      this.autoClose &&
      (!this.#toasterService ||
        (!this.#toasterService.focusIn.getValue() &&
          !this.#toasterService.mouseOver.getValue()))
    ) {
      this.stopAutoCloseTimer();

      this.#ngZone.runOutsideAngular(() => {
        this.#autoCloseTimeoutId = setTimeout(() => {
          this.close();
        }, this.#getAutoDismissDuration());
      });
    }
  }

  public stopAutoCloseTimer(): void {
    if (this.#autoCloseTimeoutId) {
      clearTimeout(this.#autoCloseTimeoutId as number);
    }
  }

  #getAutoDismissDuration(): number {
    const token = getComputedStyle(this.#elementRef.nativeElement)
      .getPropertyValue('--sky-duration-auto_dismiss')
      .trim();
    const match = /^(\d*\.?\d+)(ms|s)$/.exec(token);

    if (!match) {
      return DEFAULT_AUTO_DISMISS_DURATION;
    }

    const duration = Number(match[1]) * (match[2] === 's' ? 1000 : 1);

    return duration > 0 ? duration : DEFAULT_AUTO_DISMISS_DURATION;
  }

  #updateForToastType(): void {
    let icon: string;

    switch (this.toastTypeOrDefault) {
      case SkyToastType.Danger:
      case SkyToastType.Warning:
        icon = 'warning';
        break;
      case SkyToastType.Info:
        icon = 'info';
        break;
      case SkyToastType.Success:
        icon = 'success';
        break;
    }

    this.iconName = icon;

    let typeLabel: string;
    switch (this.toastTypeOrDefault) {
      case SkyToastType.Danger:
        typeLabel = 'danger';
        break;

      case SkyToastType.Info:
      default:
        typeLabel = 'info';
        break;

      case SkyToastType.Success:
        typeLabel = 'success';
        break;

      case SkyToastType.Warning:
        typeLabel = 'warning';
        break;
    }

    this.classNames = `sky-toast-${typeLabel}`;
  }
}
