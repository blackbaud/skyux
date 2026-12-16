import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { SkySummaryActionBarHarness } from '@skyux/action-bars/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness } from '@skyux/forms/testing';
import { SkyModalHarness } from '@skyux/modals/testing';

import { ActionBarsSummaryActionBarModalExampleComponent } from './example.component';

describe('Modal with summary action bar example', () => {
  async function setupTest(): Promise<{
    openButton: SkyButtonHarness;
    rootLoader: HarnessLoader;
  }> {
    await TestBed.configureTestingModule({
      imports: [ActionBarsSummaryActionBarModalExampleComponent],
      providers: [provideNoopSkyAnimations()],
    }).compileComponents();

    const fixture = TestBed.createComponent(
      ActionBarsSummaryActionBarModalExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const rootLoader = TestbedHarnessEnvironment.documentRootLoader(fixture);

    const openButton = await loader.getHarness(SkyButtonHarness);

    return { openButton, rootLoader };
  }

  it('should open the modal with a summary action bar', async () => {
    const { openButton, rootLoader } = await setupTest();

    await expectAsync(
      rootLoader.getHarnessOrNull(SkyModalHarness),
    ).toBeResolvedTo(null);

    await openButton.click();

    const modal = await rootLoader.getHarness(SkyModalHarness);
    await expectAsync(modal.getHeadingText()).toBeResolvedTo(
      'Modal with summary action bar',
    );
    await expectAsync(modal.getSize()).toBeResolvedTo('large');

    const summaryActionBar = await rootLoader.getHarness(
      SkySummaryActionBarHarness.with({ dataSkyId: 'donation-summary' }),
    );

    await (await summaryActionBar.getCancel()).click();

    await expectAsync(
      rootLoader.getHarnessOrNull(SkyModalHarness),
    ).toBeResolvedTo(null);
  });
});
