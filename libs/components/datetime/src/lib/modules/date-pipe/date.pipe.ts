import { OnDestroy, Pipe, PipeTransform, inject } from '@angular/core';
import { SkyAppLocaleInfo, SkyAppLocaleProvider } from '@skyux/i18n';

import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { SkyDateService } from './date.service';
import { SkyRelativeDatePipe } from './relative-date.pipe';

/**
 * Formats date values according to locale rules.
 * @example
 * ```markup
 * {{ myDate | skyDate }}
 * {{ myDate | skyDate:'medium' }}
 * {{ myDate | skyDate:'medium':'en-CA' }}
 * {{ myDate | skyDate:'relative' }}
 * ```
 */
@Pipe({
  name: 'skyDate',
  pure: false,
})
export class SkyDatePipe implements OnDestroy, PipeTransform {
  #dateSvc = inject(SkyDateService);
  #defaultFormat = 'short';
  #defaultLocale = 'en-US';
  #format: string | undefined;
  #formattedValue: string | undefined;
  #locale: string | undefined;
  #ngUnsubscribe = new Subject<void>();
  readonly #relativeDate = new SkyRelativeDatePipe();
  #value: any;

  constructor() {
    inject(SkyAppLocaleProvider)
      .getLocaleInfo()
      .pipe(takeUntil(this.#ngUnsubscribe))
      .subscribe((localeInfo: SkyAppLocaleInfo) => {
        this.#defaultLocale = localeInfo.locale;
        this.#updateFormattedValue();
      });
  }

  public ngOnDestroy(): void {
    this.#ngUnsubscribe.next();
    this.#ngUnsubscribe.complete();
    this.#relativeDate.ngOnDestroy();
  }

  /**
   * Transforms a date value using locale and format rules.
   * @param value Specifies the date value to transform.
   * @param format Specifies the format to apply to the transform. The format string is
   * constructed by a series of symbols that represent date-time values. The symbols are
   * identical to [Angular's `DatePipe`](https://angular.dev/api/common/DatePipe#pre-defined-format-options) format options.
   * Use `relative` for the `skyRelativeDate` pipe with its default options.
   * @param locale Specifies the locale code to use in the transform.
   */
  public transform(value: any, format?: string, locale?: string): string {
    this.#value = value;
    this.#format = format;
    this.#locale = locale;

    if (format === 'relative') {
      return this.#relativeDate.transform(value, { locale });
    }

    // Stops the relative date's timer if the format was relative.
    this.#relativeDate.ngOnDestroy();
    this.#updateFormattedValue();

    return this.#formattedValue ?? '';
  }

  #updateFormattedValue(): void {
    // The relative date pipe reads the locale on its next transform.
    if (this.#format === 'relative') {
      return;
    }

    const locale = this.#locale || this.#defaultLocale;
    const format = this.#format || this.#defaultFormat;

    this.#formattedValue = this.#dateSvc.format(this.#value, locale, format);
  }
}
