import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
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

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DatetimeDatepickerCustomDatesExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should render with no date selected', async () => {
    const { inputBoxHarness, datepickerHarness } = await setupTest();

    await expectAsync(inputBoxHarness.getLabelText()).toBeResolvedTo(
      'Start date',
    );
    await expectAsync(
      (await datepickerHarness.getControl()).getValue(),
    ).toBeResolvedTo('');
  });

  it('should not select a date that the custom dates disable', async () => {
    const { datepickerHarness, fixture } = await setupTest();

    await (await datepickerHarness.getControl()).setValue('10/12/2001');
    await datepickerHarness.clickCalendarButton();

    // The example loads custom dates after a delay.
    await fixture.whenStable();

    const calendarHarness = await datepickerHarness.getDatepickerCalendar();
    await calendarHarness.clickDate('Wednesday, October 10th 2001');

    await expectAsync(
      (await datepickerHarness.getControl()).getValue(),
    ).toBeResolvedTo('10/12/2001');
  });
});
