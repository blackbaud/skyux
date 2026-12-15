import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { SkyInputBoxHarness } from '@skyux/forms/testing';

import { AutonumericPresetExampleComponent } from './example.component';

describe('Predefined options example', () => {
  async function setupTest(): Promise<{ inputBoxHarness: SkyInputBoxHarness }> {
    const fixture = TestBed.createComponent(AutonumericPresetExampleComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    fixture.detectChanges();
    await fixture.whenStable();

    const inputBoxHarness = await loader.getHarness(SkyInputBoxHarness);

    return { inputBoxHarness };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AutonumericPresetExampleComponent],
    });
  });

  it('should format the initial value', async () => {
    const { inputBoxHarness } = await setupTest();
    const input = await inputBoxHarness.querySelector('input');

    await expectAsync(inputBoxHarness.getLabelText()).toBeResolvedTo(
      'Donation amount',
    );
    await expectAsync(input.getProperty('value')).toBeResolvedTo('¥1,234.57');
  });

  it('should require a value', async () => {
    const { inputBoxHarness } = await setupTest();
    const input = await inputBoxHarness.querySelector('input');

    await input.clear();
    await input.blur();

    await expectAsync(inputBoxHarness.hasRequiredError()).toBeResolvedTo(true);
  });
});
