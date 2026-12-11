import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { SkyInputBoxHarness } from '@skyux/forms/testing';

import { AutonumericInternationalFormattingExampleComponent } from './example.component';

describe('International formatting example', () => {
  async function setupTest(): Promise<{ inputBoxHarness: SkyInputBoxHarness }> {
    const fixture = TestBed.createComponent(
      AutonumericInternationalFormattingExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    fixture.detectChanges();
    await fixture.whenStable();

    const inputBoxHarness = await loader.getHarness(SkyInputBoxHarness);

    return { inputBoxHarness };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AutonumericInternationalFormattingExampleComponent],
    });
  });

  it('should format the initial value', async () => {
    const { inputBoxHarness } = await setupTest();
    const input = await inputBoxHarness.querySelector('input');

    await expectAsync(inputBoxHarness.getLabelText()).toBeResolvedTo(
      'Autonumeric value',
    );
    await expectAsync(input.getProperty('value')).toBeResolvedTo('1234,5678');
  });

  it('should require a value', async () => {
    const { inputBoxHarness } = await setupTest();
    const input = await inputBoxHarness.querySelector('input');

    await input.clear();
    await input.blur();

    await expectAsync(inputBoxHarness.hasRequiredError()).toBeResolvedTo(true);
  });
});
