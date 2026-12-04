import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { SkyDatepickerHarness } from '@skyux/datetime/testing';
import { SkyInputBoxHarness } from '@skyux/forms/testing';

import { DatetimeDatepickerFuzzyExampleComponent } from './example.component';

describe('Fuzzy datepicker example', () => {
  async function setupTest(options: { dataSkyId: string }): Promise<{
    inputHarness: SkyInputBoxHarness;
    datepickerHarness: SkyDatepickerHarness;
  }> {
    const fixture = TestBed.createComponent(
      DatetimeDatepickerFuzzyExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const inputHarness = await loader.getHarness(
      SkyInputBoxHarness.with({ dataSkyId: options.dataSkyId }),
    );
    const datepickerHarness =
      await inputHarness.queryHarness(SkyDatepickerHarness);

    fixture.detectChanges();
    await fixture.whenStable();

    return { inputHarness, datepickerHarness };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DatetimeDatepickerFuzzyExampleComponent],
    });
  });

  it('should have initial setup values', async () => {
    const { inputHarness, datepickerHarness } = await setupTest({
      dataSkyId: 'fuzzy-datepicker-example',
    });

    await expectAsync(inputHarness.getHintText()).toBeResolvedTo(
      "Include a partial date if you don't have the exact date.",
    );

    await datepickerHarness.clickCalendarButton();

    await inputHarness.clickHelpInline();
    await expectAsync(inputHarness.getHelpPopoverContent()).toBeResolvedTo(
      'Your date of birth ensures that your benefits include the supplemental at-home services for your age group.',
    );

    await datepickerHarness.clickCalendarButton();
    const calendarHarness = await datepickerHarness.getDatepickerCalendar();
    await expectAsync(calendarHarness.getSelectedValue()).toBeResolvedTo(
      'Saturday, November 5th 1955',
    );
  });

  it('should display the initial value as a fuzzy date', async () => {
    const { datepickerHarness } = await setupTest({
      dataSkyId: 'fuzzy-datepicker-example',
    });

    const input = await datepickerHarness.getControl();

    await expectAsync(input.getValue()).toBeResolvedTo('11/05/1955');
  });

  it('should display the selected date', async () => {
    const { datepickerHarness } = await setupTest({
      dataSkyId: 'fuzzy-datepicker-example',
    });

    await datepickerHarness.clickCalendarButton();
    const calendarHarness = await datepickerHarness.getDatepickerCalendar();
    await calendarHarness.clickDate('Monday, November 7th 1955');

    const input = await datepickerHarness.getControl();

    await expectAsync(input.getValue()).toBeResolvedTo('11/07/1955');
  });
});
