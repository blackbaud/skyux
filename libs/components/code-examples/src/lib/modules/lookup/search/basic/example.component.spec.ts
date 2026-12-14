import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness } from '@skyux/forms/testing';
import { SkyRepeaterHarness } from '@skyux/lists/testing';
import { SkySearchHarness } from '@skyux/lookup/testing';

import { LookupSearchBasicExampleComponent } from './example.component';

describe('Basic search example', () => {
  async function setupTest(options: { dataSkyId: string }): Promise<{
    harness: SkySearchHarness;
    loader: HarnessLoader;
    fixture: ComponentFixture<LookupSearchBasicExampleComponent>;
  }> {
    const fixture = TestBed.createComponent(LookupSearchBasicExampleComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const harness = await loader.getHarness(
      SkySearchHarness.with({ dataSkyId: options.dataSkyId }),
    );

    fixture.detectChanges();
    await fixture.whenStable();

    return { harness, loader, fixture };
  }

  async function getDisplayedTitles(loader: HarnessLoader): Promise<string[]> {
    const items = await (
      await loader.getHarness(SkyRepeaterHarness)
    ).getRepeaterItems();

    return await Promise.all(items.map((item) => item.getTitleText()));
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [LookupSearchBasicExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should setup search component', async () => {
    const { harness } = await setupTest({
      dataSkyId: 'example-search',
    });

    await expectAsync(harness.getAriaLabel()).toBeResolvedTo(
      'Search reminders',
    );
    await expectAsync(harness.getPlaceholderText()).toBeResolvedTo(
      'Search through reminders.',
    );
  });

  it('should interact with search function', async () => {
    const { harness } = await setupTest({
      dataSkyId: 'example-search',
    });

    await harness.enterText('Send');
    await expectAsync(harness.getValue()).toBeResolvedTo('Send');

    await harness.clickClearButton();
    await expectAsync(harness.getValue()).toBeResolvedTo('');
  });

  it('should filter the reminders by the search text', async () => {
    const { harness, loader } = await setupTest({
      dataSkyId: 'example-search',
    });

    await expectAsync(getDisplayedTitles(loader)).toBeResolvedTo([
      'Call Robert Hernandez',
      'Send invitation to ball',
      'Clean up desk',
      'Investigate leads',
      'Send thank you note',
    ]);

    await harness.enterText('Send');

    await expectAsync(getDisplayedTitles(loader)).toBeResolvedTo([
      'Send invitation to ball',
      'Send thank you note',
    ]);
  });

  it('should apply the predefined search text', async () => {
    const { harness, loader } = await setupTest({
      dataSkyId: 'example-search',
    });

    await (
      await loader.getHarness(
        SkyButtonHarness.with({ dataSkyId: 'predefined-search-button' }),
      )
    ).click();

    await expectAsync(harness.getValue()).toBeResolvedTo('Robert');
    await expectAsync(getDisplayedTitles(loader)).toBeResolvedTo([
      'Call Robert Hernandez',
    ]);
  });
});
