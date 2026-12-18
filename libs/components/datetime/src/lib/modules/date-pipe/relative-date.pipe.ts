import {
  ChangeDetectorRef,
  DOCUMENT,
  InjectionToken,
  NgZone,
  OnDestroy,
  Pipe,
  PipeTransform,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SkyAppLocaleProvider, SkyLibResourcesService } from '@skyux/i18n';

import {
  Observable,
  Subscription,
  fromEvent,
  interval,
  merge,
  share,
} from 'rxjs';

import { SkyDateService } from './date.service';

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

/**
 * Options for the `skyRelativeDate` pipe.
 */
export interface SkyRelativeDateOptions {
  /**
   * The `skyDate` format for dates more than seven days away.
   * @default "longDate"
   */
  exactDateFormat?: string;

  /**
   * Whether to add the time to "yesterday", "tomorrow" and exact dates, such
   * as "yesterday at 9:45 AM".
   * @default false
   */
  includeTime?: boolean;

  /**
   * The locale code to use. Defaults to the application's locale.
   */
  locale?: string;

  /**
   * Whether to show future dates as "just now". Use this for timestamps that
   * should never be in the future, where a future date only means the
   * server's clock is ahead of the browser's.
   * @default false
   */
  pastOnly?: boolean;
}

/**
 * Gets the current time for relative dates. Provide a different function in
 * tests to pin the current time.
 */
export const SKY_RELATIVE_DATE_NOW = new InjectionToken<() => Date>(
  'SKY_RELATIVE_DATE_NOW',
  {
    providedIn: 'root',
    factory: (): (() => Date) => (): Date => new Date(),
  },
);

/**
 * A value and unit for `Intl.RelativeTimeFormat`, or `justNow` for the
 * guideline's "just now", which `Intl.RelativeTimeFormat` has no phrase for.
 */
type RelativeDateLabel =
  'justNow' | [value: number, unit: Intl.RelativeTimeFormatUnit];

// One timer shared by every relative date on the page, started by the first
// subscriber and stopped with the last. A tick only reads the clock; a view is
// checked only when its text is due to change. Browsers slow timers in hidden
// tabs, so a tab coming back into view ticks too.
let relativeDateTicks: Observable<unknown> | undefined;

// Creating a formatter costs far more than formatting, and a page can show
// hundreds of relative dates.
const relativeTimeFormats = new Map<string, Intl.RelativeTimeFormat>();

/**
 * Describes a date relative to now, such as "5 minutes ago" or "in 2 days",
 * following the SKY UX content guidelines, and keeps the text current. Beyond
 * seven days it shows the exact date.
 * @example
 * ```markup
 * {{ myDate | skyRelativeDate }}
 * {{ myDate | skyRelativeDate: { pastOnly: true } }}
 * {{ myDate | skyRelativeDate: { exactDateFormat: 'mediumDate', includeTime: true } }}
 * ```
 */
@Pipe({
  name: 'skyRelativeDate',
  pure: false,
})
export class SkyRelativeDatePipe implements OnDestroy, PipeTransform {
  // Optional because the pipe can also be called from code, where there is no
  // view to refresh.
  readonly #changeDetector = inject(ChangeDetectorRef, { optional: true });
  readonly #dateSvc = inject(SkyDateService);
  #defaultLocale = 'en-US';
  readonly #document = inject(DOCUMENT);
  readonly #now = inject(SKY_RELATIVE_DATE_NOW);
  #refresh: Subscription | undefined;
  #refreshTime = 0;
  readonly #resourcesSvc = inject(SkyLibResourcesService);
  readonly #zone = inject(NgZone);

  constructor() {
    inject(SkyAppLocaleProvider)
      .getLocaleInfo()
      .pipe(takeUntilDestroyed())
      .subscribe((localeInfo) => {
        this.#defaultLocale = localeInfo.locale;
      });
  }

  public ngOnDestroy(): void {
    this.#refresh?.unsubscribe();
    this.#refresh = undefined;
  }

  /**
   * Describes a date relative to now.
   * @param value The date value to describe.
   * @param options Options for the description.
   */
  public transform(
    value: unknown,
    options: SkyRelativeDateOptions = {},
  ): string {
    const date = this.#dateSvc.parse(value);

    if (!date) {
      this.ngOnDestroy();
      return '';
    }

    const now = this.#now();
    const pastOnly = !!options.pastOnly;

    this.#updateRefresh(getRelativeDateRefreshTime(date, now, pastOnly));

    return this.#format(
      date,
      getRelativeDateLabel(date, now, pastOnly),
      options.locale || this.#defaultLocale,
      options,
    );
  }

  #format(
    date: Date,
    label: RelativeDateLabel | undefined,
    locale: string,
    options: SkyRelativeDateOptions,
  ): string {
    if (label === 'justNow') {
      return this.#resourcesSvc.getStringForLocale(
        { locale },
        'skyux_date_relative_just_now',
      );
    }

    const text = label
      ? getRelativeTimeFormat(locale, label[1]).format(...label)
      : // A parsed date always formats.
        (this.#dateSvc.format(
          date,
          locale,
          options.exactDateFormat || 'longDate',
        ) as string);
    // Of the relative labels, only "yesterday" and "tomorrow" leave the time
    // unclear.
    const showsTime =
      !label || (label[1] === 'day' && Math.abs(label[0]) === 1);

    return options.includeTime && showsTime
      ? this.#resourcesSvc.getStringForLocale(
          { locale },
          'skyux_date_relative_date_at_time',
          text,
          this.#dateSvc.format(date, locale, 'shortTime'),
        )
      : text;
  }

  #updateRefresh(refreshTime: number | undefined): void {
    const changeDetector = this.#changeDetector;

    if (!changeDetector || refreshTime === undefined) {
      this.ngOnDestroy();
      return;
    }

    this.#refreshTime = refreshTime;

    // Outside the zone so ticks neither trigger change detection nor keep the
    // app from becoming stable. Re-entering the zone runs a check when due.
    this.#refresh ??= this.#zone.runOutsideAngular(() =>
      (relativeDateTicks ??= merge(
        interval(10_000),
        fromEvent(this.#document, 'visibilitychange'),
      ).pipe(share())).subscribe(() => {
        if (this.#now().getTime() >= this.#refreshTime) {
          this.#zone.run(() => changeDetector.markForCheck());
        }
      }),
    );
  }
}

function getRelativeTimeFormat(
  locale: string,
  unit: Intl.RelativeTimeFormatUnit,
): Intl.RelativeTimeFormat {
  // "auto" gives "yesterday", "tomorrow" and "now"; "always" keeps
  // "1 week ago" from becoming "last week".
  const numeric = unit === 'day' || unit === 'second' ? 'auto' : 'always';
  const key = `${locale}|${numeric}`;
  let format = relativeTimeFormats.get(key);

  if (!format) {
    format = new Intl.RelativeTimeFormat(locale, { numeric });
    relativeTimeFormats.set(key, format);
  }

  return format;
}

/**
 * Describes `date` relative to `now`, following the SKY UX content guidelines:
 * relative times within 24 hours, then calendar days, then undefined beyond
 * seven days, where the guidelines switch to an exact date.
 */
function getRelativeDateLabel(
  date: Date,
  now: Date,
  pastOnly: boolean,
): RelativeDateLabel | undefined {
  // Past only treats a future date as now, which reads "just now".
  const elapsed = pastOnly
    ? Math.max(0, now.getTime() - date.getTime())
    : now.getTime() - date.getTime();
  const distance = Math.abs(elapsed);
  // Intl takes negative values for the past.
  const sign = elapsed >= 0 ? -1 : 1;
  const days = calendarDaysApart(date, now);

  if (distance < MINUTE_MS) {
    return elapsed >= 0 ? 'justNow' : [0, 'second'];
  }
  if (distance < HOUR_MS) {
    return [sign * Math.floor(distance / MINUTE_MS), 'minute'];
  }

  // The day clocks fall back lasts 25 hours, so a time over 24 hours away can
  // still be on the same calendar day, which is not "yesterday" or "tomorrow".
  if (distance < DAY_MS || days === 0) {
    return [sign * Math.floor(distance / HOUR_MS), 'hour'];
  }
  if (days < 7) {
    return [sign * days, 'day'];
  }
  if (days === 7) {
    return [sign, 'week'];
  }

  return undefined;
}

/**
 * Gets the time, in milliseconds since the epoch, when the label for `date`
 * next changes, or undefined when it never changes again.
 */
function getRelativeDateRefreshTime(
  date: Date,
  now: Date,
  pastOnly: boolean,
): number | undefined {
  const elapsed = now.getTime() - date.getTime();

  // "just now" until the date is a minute old.
  if (elapsed < 0 && pastOnly) {
    return date.getTime() + MINUTE_MS;
  }

  const distance = Math.abs(elapsed);
  const days = calendarDaysApart(date, now);

  if (distance < DAY_MS || days === 0) {
    const unit = distance < HOUR_MS ? MINUTE_MS : HOUR_MS;
    const units = Math.floor(distance / unit);

    // A past date changes as it ages into the next unit. A future date changes
    // as it comes within one unit fewer, and "now" becomes "just now" when the
    // date arrives.
    return elapsed >= 0
      ? date.getTime() + (units + 1) * unit
      : date.getTime() - units * unit;
  }

  // Past the exact-date cutoff the text is fixed.
  if (elapsed >= 0 && days > 7) {
    return undefined;
  }

  // Day labels change at local midnight. A future date also changes to hours
  // when it comes within a day.
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
  ).getTime();

  return elapsed >= 0
    ? nextMidnight
    : Math.min(nextMidnight, date.getTime() - DAY_MS);
}

function calendarDaysApart(a: Date, b: Date): number {
  const aMidnight = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const bMidnight = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());

  return Math.abs(Math.round((bMidnight - aMidnight) / DAY_MS));
}
