import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { SkyInputBoxHarness } from '@skyux/forms/testing';

import { AutonumericOptionsProviderExampleComponent } from './example.component';

describe('Options provider example', () => {
  async function setupTest(): Promise<{ loader: HarnessLoader }> {
    const fixture = TestBed.createComponent(
      AutonumericOptionsProviderExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    fixture.detectChanges();
    await fixture.whenStable();

    return { loader };
  }

  async function getInputValue(
    loader: HarnessLoader,
    labelText: string,
  ): Promise<string> {
    for (const inputBox of await loader.getAllHarnesses(SkyInputBoxHarness)) {
      if ((await inputBox.getLabelText()) === labelText) {
        return await (
          await inputBox.querySelector('input')
        ).getProperty('value');
      }
    }

    throw new Error(`Could not find input box "${labelText}".`);
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AutonumericOptionsProviderExampleComponent],
    });
  });

  it('should format values with the provided options', async () => {
    const { loader } = await setupTest();

    await expectAsync(getInputValue(loader, 'Donation amount')).toBeResolvedTo(
      '1234,57 €',
    );
  });

  it('should let an input override the provided options', async () => {
    const { loader } = await setupTest();

    await expectAsync(getInputValue(loader, 'Pledge amount')).toBeResolvedTo(
      '2346 €',
    );
  });
});
