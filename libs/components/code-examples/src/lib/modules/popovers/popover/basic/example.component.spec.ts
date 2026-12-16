import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyPopoverHarness } from '@skyux/popovers/testing';

import { PopoversPopoverBasicExampleComponent } from './example.component';

describe('Basic popover', () => {
  async function setupTest(): Promise<{
    popoverHarness: SkyPopoverHarness;
  }> {
    const fixture = TestBed.createComponent(
      PopoversPopoverBasicExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);

    fixture.detectChanges();
    await fixture.whenStable();

    const popoverHarness = await loader.getHarness(
      SkyPopoverHarness.with({
        dataSkyId: 'popover-example',
      }),
    );

    return { popoverHarness };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [PopoversPopoverBasicExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should open and close when the user interacts with the trigger', async () => {
    const { popoverHarness } = await setupTest();

    await expectAsync(popoverHarness.isOpen()).toBeResolvedTo(false);

    await popoverHarness.clickPopoverButton();
    await expectAsync(popoverHarness.isOpen()).toBeResolvedTo(true);

    await popoverHarness.clickPopoverButton();
    await expectAsync(popoverHarness.isOpen()).toBeResolvedTo(false);
  });

  it('should expose content properties when visible', async () => {
    const { popoverHarness } = await setupTest();

    await popoverHarness.clickPopoverButton();
    const contentHarness = await popoverHarness.getPopoverContent();

    await expectAsync(contentHarness.getTitleText()).toBeResolvedTo(
      'Did you know?',
    );
    await expectAsync(contentHarness.getBodyText()).toBeResolvedTo(
      'This is a popover.',
    );
    await expectAsync(contentHarness.getAlignment()).toBeResolvedTo('center');

    await popoverHarness.clickPopoverButton();
    // Attempting to call this method when the popover is closed will result in an error.
    await expectAsync(popoverHarness.getPopoverContent()).toBeRejectedWithError(
      'Unable to retrieve the popover content because the popover is not open.',
    );
  });
});
