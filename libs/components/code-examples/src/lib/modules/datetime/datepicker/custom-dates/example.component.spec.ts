import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyDatepickerHarness } from '@skyux/datetime/testing';
import { SkyInputBoxHarness } from '@skyux/forms/testing';

import { DatetimeDatepickerCustomDatesExampleComponent } from './example.component';

describe('Datepicker with custom dates example', () => {
  async function setupTest(): Promise<{
    inputBoxHarness: SkyInputBoxHarness;
    datepickerHarness: SkyDatepickerHarness;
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

    return { inputBoxHarness, datepickerHarness };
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
});
