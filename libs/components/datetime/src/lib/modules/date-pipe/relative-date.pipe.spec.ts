// cspell:ignore hace minutos
import { Component, input } from '@angular/core';
import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { expect, expectAsync } from '@skyux-sdk/testing';
import { SkyAppLocaleInfo, SkyAppLocaleProvider } from '@skyux/i18n';

import { BehaviorSubject } from 'rxjs';

import { SkyDateService } from './date.service';
import {
  SKY_RELATIVE_DATE_NOW,
  SkyRelativeDateOptions,
  SkyRelativeDatePipe,
} from './relative-date.pipe';

// OnPush by default, so the view only updates when the pipe marks it for check.
@Component({
  selector: 'sky-relative-date-pipe-test',
  imports: [SkyRelativeDatePipe],
  template: `{{ dateValue() | skyRelativeDate: options() }}`,
})
class RelativeDatePipeTestComponent {
  public readonly dateValue = input<Date>();
  public readonly options = input<SkyRelativeDateOptions>();
}

const minute = 60_000;
const hour = 60 * minute;

describe('Relative date pipe', () => {
  let clock: Date;
  let localeStream: BehaviorSubject<SkyAppLocaleInfo>;

  function ago(ms: number): Date {
    return new Date(clock.getTime() - ms);
  }

  function from(ms: number): Date {
    return new Date(clock.getTime() + ms);
  }

  // A pipe called from code has no view, so it never starts a timer.
  function describeDate(
    value: unknown,
    options?: SkyRelativeDateOptions,
  ): string {
    return TestBed.runInInjectionContext(() =>
      new SkyRelativeDatePipe().transform(value, options),
    );
  }

  function formatDate(date: Date, format: string): string {
    return TestBed.inject(SkyDateService).format(date, 'en-US', format) ?? '';
  }

  beforeEach(() => {
    clock = new Date(2026, 9, 15, 12, 0);
    localeStream = new BehaviorSubject<SkyAppLocaleInfo>({ locale: 'en-US' });

    TestBed.configureTestingModule({
      providers: [
        { provide: SKY_RELATIVE_DATE_NOW, useValue: (): Date => clock },
        {
          provide: SkyAppLocaleProvider,
          useValue: {
            defaultLocale: 'en-US',
            getLocaleInfo: (): BehaviorSubject<SkyAppLocaleInfo> =>
              localeStream,
          },
        },
      ],
    });
  });

  describe('text', () => {
    it('should describe a date under a minute old as just now', async () => {
      await expectAsync(describeDate(ago(59_000))).toEqualLibResourceText(
        'skyux_date_relative_just_now',
      );
    });

    it('should count whole minutes under an hour', () => {
      expect(describeDate(ago(minute))).toEqual('1 minute ago');
      expect(describeDate(ago(59 * minute + 59_000))).toEqual('59 minutes ago');
    });

    it('should count whole hours under a day, even across midnight', () => {
      expect(describeDate(ago(hour))).toEqual('1 hour ago');
      expect(describeDate(ago(23 * hour))).toEqual('23 hours ago');
    });

    it('should keep counting hours for a 25-hour day', () => {
      // A 25-hour day happens when clocks fall back, so mock the calendar day
      // instead of depending on the test machine's time zone.
      const date = new Date(2026, 10, 1, 0, 30);
      clock = new Date(date.getTime() + 24 * hour + 10 * minute);
      spyOn(clock, 'getDate').and.returnValue(date.getDate());

      expect(describeDate(date)).toEqual('24 hours ago');
    });

    it('should count calendar days under a week', () => {
      expect(describeDate(new Date(2026, 9, 14, 9, 0))).toEqual('yesterday');
      expect(describeDate(new Date(2026, 9, 9, 0, 0))).toEqual('6 days ago');
    });

    it('should describe seven calendar days ago as one week', () => {
      expect(describeDate(new Date(2026, 9, 8, 8, 0))).toEqual('1 week ago');
    });

    it('should show the long date after seven days', () => {
      const date = new Date(2026, 9, 7, 12, 0);

      expect(describeDate(date)).toEqual(formatDate(date, 'longDate'));
    });

    it('should describe future dates', () => {
      expect(describeDate(from(5_000))).toEqual('now');
      expect(describeDate(from(minute))).toEqual('in 1 minute');
      expect(describeDate(from(23 * hour))).toEqual('in 23 hours');
      expect(describeDate(new Date(2026, 9, 16, 15, 0))).toEqual('tomorrow');
      expect(describeDate(new Date(2026, 9, 21, 23, 0))).toEqual('in 6 days');
      expect(describeDate(new Date(2026, 9, 22, 8, 0))).toEqual('in 1 week');
    });

    it('should show the long date beyond seven days', () => {
      const date = new Date(2026, 9, 23, 12, 0);

      expect(describeDate(date)).toEqual(formatDate(date, 'longDate'));
    });

    it('should describe any future date as just now when past only', async () => {
      await expectAsync(
        describeDate(from(3 * hour), { pastOnly: true }),
      ).toEqualLibResourceText('skyux_date_relative_just_now');
    });

    it('should use the given locale', () => {
      expect(describeDate(ago(5 * minute), { locale: 'es' })).toEqual(
        'hace 5 minutos',
      );
    });

    it("should use the app's locale by default", () => {
      localeStream.next({ locale: 'es' });

      expect(describeDate(ago(5 * minute))).toEqual('hace 5 minutos');
    });

    it('should use the given exact date format', () => {
      const date = new Date(2026, 9, 1);

      expect(describeDate(date, { exactDateFormat: 'shortDate' })).toEqual(
        formatDate(date, 'shortDate'),
      );
    });

    it('should add the time to yesterday and exact dates', async () => {
      const yesterday = new Date(2026, 9, 14, 9, 45);
      const exact = new Date(2026, 9, 1, 9, 45);
      const time = formatDate(yesterday, 'shortTime');

      await expectAsync(
        describeDate(yesterday, { includeTime: true }),
      ).toEqualLibResourceText('skyux_date_relative_date_at_time', [
        'yesterday',
        time,
      ]);
      await expectAsync(
        describeDate(exact, { includeTime: true }),
      ).toEqualLibResourceText('skyux_date_relative_date_at_time', [
        formatDate(exact, 'longDate'),
        time,
      ]);
    });

    it('should not add the time to other relative dates', () => {
      expect(
        describeDate(new Date(2026, 9, 12, 9, 45), { includeTime: true }),
      ).toEqual('3 days ago');
    });

    it('should return an empty string for an empty value', () => {
      expect(describeDate(undefined)).toEqual('');
    });
  });

  describe('refresh', () => {
    let fixture: ComponentFixture<RelativeDatePipeTestComponent>;

    function text(): string {
      return fixture.nativeElement.textContent.trim();
    }

    // Call inside fakeAsync: the first render starts the pipe's timer.
    function render(
      dateValue: Date | undefined,
      options?: SkyRelativeDateOptions,
    ): void {
      fixture.componentRef.setInput('dateValue', dateValue);
      fixture.componentRef.setInput('options', options);
      fixture.autoDetectChanges();
      tick();
    }

    // Checks that the view is not checked just before `refreshTime` and is
    // checked on the first tick after it.
    function expectRefreshAt(
      date: Date,
      refreshTime: number,
      options?: SkyRelativeDateOptions,
    ): void {
      render(date, options);
      const parseSpy = spyOn(
        TestBed.inject(SkyDateService),
        'parse',
      ).and.callThrough();

      clock = new Date(refreshTime - 1);
      tick(10_000);
      expect(parseSpy).not.toHaveBeenCalled();

      clock = new Date(refreshTime);
      tick(10_000);
      expect(parseSpy).toHaveBeenCalled();

      fixture.destroy();
    }

    const nextMidnight = new Date(2026, 9, 16).getTime();

    beforeEach(() => {
      fixture = TestBed.createComponent(RelativeDatePipeTestComponent);
    });

    it('should update the text as time passes', fakeAsync(() => {
      render(ago(5 * minute + 5_000));
      expect(text()).toEqual('5 minutes ago');

      clock = from(minute);
      tick(10_000);
      expect(text()).toEqual('6 minutes ago');

      fixture.destroy();
    }));

    it('should refresh at the next whole minute under an hour', fakeAsync(() => {
      const date = ago(5 * minute + 30_000);

      expectRefreshAt(date, date.getTime() + 6 * minute);
    }));

    it('should refresh at the next whole hour under a day', fakeAsync(() => {
      const date = ago(90 * minute);

      expectRefreshAt(date, date.getTime() + 2 * hour);
    }));

    it('should refresh day labels at local midnight', fakeAsync(() => {
      expectRefreshAt(new Date(2026, 9, 13, 9, 0), nextMidnight);
    }));

    it('should not start a timer past the exact-date cutoff', fakeAsync(() => {
      render(new Date(2026, 9, 1));
      // fakeAsync fails the test if the shared timer is still running.
    }));

    it('should refresh a future date under a minute away when it arrives', fakeAsync(() => {
      const date = from(30_000);

      expectRefreshAt(date, date.getTime());
    }));

    it('should refresh a future date when it comes a whole unit closer', fakeAsync(() => {
      const date = from(4 * minute + 30_000);

      expectRefreshAt(date, date.getTime() - 4 * minute);
    }));

    it('should refresh a future date when it comes within a day', fakeAsync(() => {
      expectRefreshAt(new Date(2026, 9, 16, 15, 0), clock.getTime() + 3 * hour);
    }));

    it('should refresh a far future date at local midnight', fakeAsync(() => {
      expectRefreshAt(new Date(2027, 0, 1), nextMidnight);
    }));

    it('should refresh a minute after the date arrives when past only', fakeAsync(() => {
      const date = from(3 * hour);

      expectRefreshAt(date, date.getTime() + minute, { pastOnly: true });
    }));

    it('should check again when the page becomes visible', fakeAsync(() => {
      render(ago(5 * minute + 5_000));

      // Browsers slow timers in hidden tabs, so time can pass with no tick.
      clock = from(2 * minute);
      document.dispatchEvent(new Event('visibilitychange'));
      tick();

      expect(text()).toEqual('7 minutes ago');

      fixture.destroy();
    }));

    it('should stop the timer when the value is cleared', fakeAsync(() => {
      render(ago(30_000));
      render(undefined);

      expect(text()).toEqual('');
    }));

    it('should stop the timer when destroyed', fakeAsync(() => {
      render(ago(30_000));

      fixture.destroy();
    }));
  });
});

describe('SKY_RELATIVE_DATE_NOW', () => {
  it('should get the current time by default', () => {
    const before = Date.now();
    const now = TestBed.inject(SKY_RELATIVE_DATE_NOW)().getTime();

    expect(now).toBeGreaterThanOrEqual(before);
    expect(now).toBeLessThanOrEqual(Date.now());
  });
});
