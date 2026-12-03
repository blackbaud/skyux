import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyDatepickerHarness } from '@skyux/datetime/testing';
import { SkyInputBoxHarness } from '@skyux/forms/testing';

import { DatetimeDatepickerCustomDatesExampleComponent } from './example.component';

describe('Datepicker with custom dates example', () => {
  async function setupTest(): Promise<{
    inputBoxHarness: SkyInputBoxHarness;
    datepickerHarness: SkyDatepickerHarness;
    fixture: ComponentFixture<DatetimeDatepickerCustomDatesExampleComponent>;
  }> {
    const fixture = TestBed.createComponent(
      DatetimeDatepickerCustomDatesExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const inputBoxHarness = await loader.getHarness(
      SkyInputBoxHarness.with({ dataSkyId: 'start-date' }),
    );
    const datepickerHarness =
      await inputBoxHarness.queryHarness(SkyDatepickerHarness);

    fixture.detectChanges();
    await fixture.whenStable();

    return { inputBoxHarness, datepickerHarness, fixture };
  }

  /**
   * Gets a day button in the open calendar by its accessible label. The calendar
   * renders in an overlay outside the fixture, so it is queried from the document.
   */
  function getDayButton(label: string): HTMLButtonElement {
    const button = document.querySelector<HTMLButtonElement>(
      `sky-daypicker button[aria-label="${label}"]`,
    );

    if (!button) {
      throw new Error(`Unable to find a day labeled "${label}".`);
    }

    return button;
  }

  function getKeyDateText(label: string): string | null | undefined {
    return getDayButton(label)
      .closest('.sky-daypicker-cell')
      ?.getAttribute('aria-label');
  }

  function isKeyDate(label: string): boolean {
    return getDayButton(label).classList.contains(
      'sky-datepicker-btn-key-date',
    );
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DatetimeDatepickerCustomDatesExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should render with no date selected', async () => {
    const { inputBoxHarness, datepickerHarness, fixture } = await setupTest();

    await expectAsync(inputBoxHarness.getLabelText()).toBeResolvedTo(
      'Start date',
    );
    await expectAsync(
      (await datepickerHarness.getControl()).getValue(),
    ).toBeResolvedTo('');

    const selectedDate = fixture.debugElement.query(By.css('sky-code'))
      .nativeElement as HTMLElement;

    expect(selectedDate.textContent?.trim()).toBe('null');
  });

  it('should show the custom dates after they load', async () => {
    const { datepickerHarness, fixture } = await setupTest();

    // Select a date so the calendar opens to a known month.
    await (await datepickerHarness.getControl()).setValue('10/12/2001');
    await datepickerHarness.clickCalendarButton();

    // The example loads custom dates after a delay.
    await fixture.whenStable();

    expect(isKeyDate('Monday, October 8th 2001')).toBeTrue();
    expect(getKeyDateText('Monday, October 8th 2001')).toBe(
      'Department all hands',
    );
    expect(getKeyDateText('Saturday, October 13th 2001')).toBe(
      'Key note speaker, Focus group',
    );

    expect(getDayButton('Wednesday, October 10th 2001').disabled).toBeTrue();
    expect(getKeyDateText('Wednesday, October 10th 2001')).toBe(
      'Federal holiday',
    );

    expect(getDayButton('Thursday, October 11th 2001').disabled).toBeTrue();
    expect(isKeyDate('Thursday, October 11th 2001')).toBeFalse();

    expect(getDayButton('Tuesday, October 16th 2001').disabled).toBeFalse();
    expect(isKeyDate('Tuesday, October 16th 2001')).toBeFalse();
  });

  it('should not select a disabled date', async () => {
    const { datepickerHarness, fixture } = await setupTest();

    await (await datepickerHarness.getControl()).setValue('10/12/2001');
    await datepickerHarness.clickCalendarButton();
    await fixture.whenStable();

    const calendarHarness = await datepickerHarness.getDatepickerCalendar();
    await calendarHarness.clickDate('Wednesday, October 10th 2001');

    await expectAsync(
      (await datepickerHarness.getControl()).getValue(),
    ).toBeResolvedTo('10/12/2001');
  });
});
