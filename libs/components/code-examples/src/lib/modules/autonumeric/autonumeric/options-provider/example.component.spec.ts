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
    dataSkyId: string,
  ): Promise<string> {
    const inputBox = await loader.getHarness(
      SkyInputBoxHarness.with({ dataSkyId }),
    );

    return await (await inputBox.querySelector('input')).getProperty('value');
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AutonumericOptionsProviderExampleComponent],
    });
  });

  it('should format values with the provided options', async () => {
    const { loader } = await setupTest();

    await expectAsync(getInputValue(loader, 'donation-amount')).toBeResolvedTo(
      '1234,57 €',
    );
  });

  it('should let an input override the provided options', async () => {
    const { loader } = await setupTest();

    await expectAsync(getInputValue(loader, 'pledge-amount')).toBeResolvedTo(
      '2346 €',
    );
  });
});
