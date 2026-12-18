// cspell:ignore hace minutos
import { Component, input } from '@angular/core';
import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { expect } from '@skyux-sdk/testing';
import {
  SkyAppLocaleInfo,
  SkyAppLocaleProvider,
  SkyIntlDateFormatter,
} from '@skyux/i18n';

import { BehaviorSubject } from 'rxjs';

import { SkyDatePipeModule } from './date-pipe.module';
import { SkyDatePipe } from './date.pipe';
import { SkyDateService } from './date.service';
import { DatePipeTestComponent } from './fixtures/date-pipe.component.fixture';
import { DatePipeTestModule } from './fixtures/date-pipe.module.fixture';
import { SKY_RELATIVE_DATE_NOW } from './relative-date.pipe';

// OnPush by default, so the view only updates when the pipe marks it for check.
@Component({
  selector: 'sky-relative-date-pipe-test',
  imports: [SkyDatePipeModule],
  template: `{{ dateValue() | skyDate: format() : locale() }}`,
})
class RelativeDatePipeTestComponent {
  public readonly dateValue = input<Date>();
  public readonly format = input('relative');
  public readonly locale = input<string>();
}

describe('Date pipe', () => {
  let fixture: ComponentFixture<DatePipeTestComponent>;
  let mockLocaleProvider: SkyAppLocaleProvider;
  let mockLocaleStream: BehaviorSubject<SkyAppLocaleInfo>;
  let clock: Date;

  beforeEach(() => {
    clock = new Date(2026, 9, 15, 12, 0);
    mockLocaleStream = new BehaviorSubject({
      locale: 'en-US',
    });

    mockLocaleProvider = {
      defaultLocale: 'en-US',
      getLocaleInfo: () => mockLocaleStream,
    };

    TestBed.configureTestingModule({
      imports: [DatePipeTestModule],
      providers: [
        {
          provide: SkyAppLocaleProvider,
          useValue: mockLocaleProvider,
        },
        { provide: SKY_RELATIVE_DATE_NOW, useValue: (): Date => clock },
      ],
    });

    fixture = TestBed.createComponent(DatePipeTestComponent);
  });

  it('should format a date object', () => {
    fixture.detectChanges();
    const value = fixture.nativeElement.textContent.trim();
    const expectedValues = [
      '1/1/2000, 12:00 AM',
      '1/1/2000 12:00 AM', // IE 11
    ];
    expect(expectedValues).toContain(value);
  });

  it('should throw an error when provided an invalid date', () => {
    expect(() => {
      fixture.componentRef.setInput('dateValue', 'foobar');
      fixture.detectChanges();
    }).toThrow(new Error('Invalid value: foobar'));
  });

  it('should format a timestamp', () => {
    fixture.componentRef.setInput(
      'dateValue',
      new Date(2000, 0, 1, 0).getTime(),
    );
    fixture.detectChanges();
    const value = fixture.nativeElement.textContent.trim();
    const expectedValues = [
      '1/1/2000, 12:00 AM',
      '1/1/2000 12:00 AM', // IE 11
    ];
    expect(expectedValues).toContain(value);
  });

  it('should format an ISO date string', () => {
    const isoString = new Date(2000, 0, 1, 0).toISOString();
    fixture.componentRef.setInput('dateValue', isoString);
    fixture.detectChanges();
    const value = fixture.nativeElement.textContent.trim();
    const expectedValues = [
      '1/1/2000, 12:00 AM',
      '1/1/2000 12:00 AM', // IE 11
    ];
    expect(expectedValues).toContain(value);
  });

  it('should format an incomplete ISO date string without time', () => {
    fixture.componentRef.setInput('dateValue', '2000-01-01');
    fixture.detectChanges();
    const value = fixture.nativeElement.textContent.trim();
    const expectedValues = [
      '1/1/2000, 12:00 AM',
      '1/1/2000 12:00 AM', // IE 11
    ];
    expect(expectedValues).toContain(value);
  });

  it('should format an incomplete ISO date string without time zone', () => {
    fixture.componentRef.setInput('dateValue', '2020-03-03T00:00:00');
    fixture.detectChanges();
    const value = fixture.nativeElement.textContent.trim();
    const expectedValues = [
      '3/3/2020, 12:00 AM',
      '3/3/2020 12:00 AM', // IE 11
    ];
    expect(expectedValues).toContain(value);
  });

  it('should format a date string', () => {
    fixture.componentRef.setInput('dateValue', '2000/1/1');
    fixture.detectChanges();
    const value = fixture.nativeElement.textContent.trim();
    const expectedValues = [
      '1/1/2000, 12:00 AM',
      '1/1/2000 12:00 AM', // IE 11
    ];
    expect(expectedValues).toContain(value);
  });

  it('should ignore empty values', () => {
    fixture.componentRef.setInput('dateValue', undefined);
    fixture.detectChanges();
    const value = fixture.nativeElement.textContent.trim();
    expect(value).toEqual('');
  });

  it('should not support other objects', () => {
    try {
      fixture.componentRef.setInput('dateValue', { foo: 'bar' });
      fixture.detectChanges();
      fixture.nativeElement.textContent.trim();

      fail('It should fail!');
    } catch (err) {
      expect(err).toExist();
    }
  });

  it('should support Angular DatePipe formats', () => {
    fixture.componentRef.setInput('format', 'fullDate');
    fixture.detectChanges();
    const value = fixture.nativeElement.textContent.trim();
    const expectedValues = [
      'Saturday, January 1, 2000',
      'Saturday, January 01, 2000', // IE 11
    ];
    expect(expectedValues).toContain(value);
  });

  it('should default to mediumDate format', () => {
    fixture.componentRef.setInput('format', undefined);
    fixture.detectChanges();
    const value = fixture.nativeElement.textContent.trim();
    const expectedValues = [
      '1/1/2000, 12:00 AM',
      '1/1/2000 12:00 AM', // IE 11
    ];
    expect(expectedValues).toContain(value);
  });

  it('should support changing locale inline', () => {
    fixture.componentRef.setInput('locale', 'fr-CA');
    fixture.detectChanges();
    const value = fixture.nativeElement.textContent.trim();
    const expectedValues = [
      '2000-01-01 00 h 00',
      '2000-01-01, 00 h 00', // Chrome 88
      '2000-01-01 00:00', // IE 11
    ];
    expect(expectedValues).toContain(value);
  });

  it('should respect locale set by SkyAppLocaleProvider', () => {
    fixture.detectChanges();

    let value = fixture.nativeElement.textContent.trim();
    let expectedValues = [
      '1/1/2000, 12:00 AM',
      '1/1/2000 12:00 AM', // IE 11
    ];
    expect(expectedValues).toContain(value);

    mockLocaleStream.next({
      locale: 'fr-CA',
    });

    fixture.detectChanges();

    value = fixture.nativeElement.textContent.trim();
    expectedValues = [
      '2000-01-01 00 h 00',
      '2000-01-01, 00 h 00', // Chrome 88
      '2000-01-01 00:00', // IE 11
    ];
    expect(expectedValues).toContain(value);
  });

  it('should default to en-US locale', () => {
    TestBed.runInInjectionContext(() => {
      const date = new Date(2000, 0, 1);
      const pipe = new SkyDatePipe();
      const expectedValues = [
        '1/1/2000, 12:00 AM',
        '1/1/2000 12:00 AM', // IE 11
      ];

      const value = pipe.transform(date, 'short');
      expect(expectedValues).toContain(value);
    });
  });

  it('should format invalid in IE ISO date', () => {
    fixture.componentRef.setInput('format', 'shortDate');
    fixture.componentRef.setInput('dateValue', '2017-01-11T09:25:14.014-0500');
    fixture.detectChanges();
    const value = fixture.nativeElement.textContent.trim();
    const expectedValues = [
      '1/11/2017',
      '1/12/2017', // Firefox
    ];
    expect(expectedValues).toContain(value);
  });

  it('should format invalid in Safari ISO date', () => {
    fixture.componentRef.setInput('format', 'shortDate');
    fixture.componentRef.setInput('dateValue', '2017-01-20T19:00:00+0000');
    fixture.detectChanges();
    const value = fixture.nativeElement.textContent.trim();
    const expectedValues = [
      '1/20/2017',
      '1/21/2017', // Firefox
    ];
    expect(expectedValues).toContain(value);
  });

  it('should revert to provided format pattern if a match is not found in our SkyDateService aliases', () => {
    const spy = spyOn(SkyIntlDateFormatter, 'format');
    fixture.componentRef.setInput('format', 'NOT_A_REAL_FORMAT');
    fixture.componentRef.setInput('dateValue', '2000-01-01');
    fixture.detectChanges();
    expect(spy).toHaveBeenCalledWith(
      jasmine.any(Date),
      jasmine.any(String),
      'NOT_A_REAL_FORMAT',
    );
  });

  it('should work as an injectable', () => {
    fixture.detectChanges();

    const date = new Date(2000, 0, 1);
    const expectedValues = [
      '2000-01-01 00 h 00',
      '2000-01-01, 00 h 00', // Chrome 88
      '2000-01-01 00:00', // IE 11
    ];

    const result = fixture.componentInstance.getDatePipeResult(
      date,
      'short',
      'fr-CA',
    );

    expect(expectedValues).toContain(result);
  });

  describe('relative format', () => {
    let relativeFixture: ComponentFixture<RelativeDatePipeTestComponent>;

    function text(): string {
      return relativeFixture.nativeElement.textContent.trim();
    }

    // Call inside fakeAsync: the first render starts the pipe's timer.
    function render(dateValue: Date): void {
      relativeFixture.componentRef.setInput('dateValue', dateValue);
      relativeFixture.autoDetectChanges();
      tick();
    }

    beforeEach(() => {
      relativeFixture = TestBed.createComponent(RelativeDatePipeTestComponent);
    });

    it('should describe the date with the relative date pipe', fakeAsync(() => {
      render(new Date(clock.getTime() - 5 * 60_000 - 5_000));
      expect(text()).toEqual('5 minutes ago');

      clock = new Date(clock.getTime() + 60_000);
      tick(10_000);
      expect(text()).toEqual('6 minutes ago');

      relativeFixture.destroy();
    }));

    it('should use the given locale', fakeAsync(() => {
      relativeFixture.componentRef.setInput('locale', 'es');
      render(new Date(clock.getTime() - 5 * 60_000));

      expect(text()).toEqual('hace 5 minutos');

      relativeFixture.destroy();
    }));

    it('should follow a change to the app locale', fakeAsync(() => {
      const date = new Date(clock.getTime() - 5 * 60_000);
      render(date);

      mockLocaleStream.next({ locale: 'es' });
      relativeFixture.componentRef.setInput('dateValue', new Date(date));
      tick();

      expect(text()).toEqual('hace 5 minutos');

      relativeFixture.destroy();
    }));

    it('should stop the timer when the format changes', fakeAsync(() => {
      render(clock);
      relativeFixture.componentRef.setInput('format', 'shortDate');
      tick();

      expect(text()).toEqual(
        TestBed.inject(SkyDateService).format(clock, undefined, 'shortDate') ??
          '',
      );
      // fakeAsync fails the test if the shared timer is still running.
    }));

    it('should stop the timer when destroyed', fakeAsync(() => {
      render(clock);

      relativeFixture.destroy();
    }));
  });
});
