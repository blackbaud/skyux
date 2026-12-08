import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyFlyoutHarness } from '@skyux/flyout/testing';
import { SkyButtonHarness } from '@skyux/forms/testing';

import { FlyoutCustomHeadersExampleComponent } from './example.component';

describe('Custom headers flyout example', () => {
  async function setupTest(openButtonDataSkyId: string): Promise<{
    alertSpy: jasmine.Spy;
    flyoutHarness: SkyFlyoutHarness;
  }> {
    await TestBed.configureTestingModule({
      imports: [FlyoutCustomHeadersExampleComponent],
      providers: [provideNoopSkyAnimations()],
    }).compileComponents();

    const alertSpy = spyOn(window, 'alert');
    const fixture = TestBed.createComponent(
      FlyoutCustomHeadersExampleComponent,
    );

    const openButton = await TestbedHarnessEnvironment.loader(
      fixture,
    ).getHarness(SkyButtonHarness.with({ dataSkyId: openButtonDataSkyId }));
    await openButton.click();

    const flyoutHarness: SkyFlyoutHarness =
      await TestbedHarnessEnvironment.documentRootLoader(fixture).getHarness(
        SkyFlyoutHarness,
      );

    return { alertSpy, flyoutHarness };
  }

  it('should set up the flyout with iterators', async () => {
    const { alertSpy, flyoutHarness } = await setupTest(
      'iterators-flyout-button',
    );

    await expectAsync(flyoutHarness.getAriaLabelledBy()).toBeResolvedTo(
      'flyout-title',
    );

    // The previous button is disabled on the first record.
    await expectAsync(
      flyoutHarness.clickPreviousIteratorButton(),
    ).toBeRejectedWithError(
      'Could not click the previous iterator because it is disabled.',
    );

    await flyoutHarness.clickNextIteratorButton();
    expect(alertSpy).toHaveBeenCalledWith('Next iterator button clicked!');

    await flyoutHarness.clickPreviousIteratorButton();
    expect(alertSpy).toHaveBeenCalledWith('Previous iterator button clicked!');

    await expectAsync(
      flyoutHarness.clickPreviousIteratorButton(),
    ).toBeRejectedWithError(
      'Could not click the previous iterator because it is disabled.',
    );

    // The next button is disabled on the last record.
    await flyoutHarness.clickNextIteratorButton();
    await flyoutHarness.clickNextIteratorButton();
    await flyoutHarness.clickNextIteratorButton();

    await expectAsync(
      flyoutHarness.clickNextIteratorButton(),
    ).toBeRejectedWithError(
      'Could not click the next iterator because it is disabled.',
    );
  });

  it('should set up the flyout with permalink', async () => {
    const { flyoutHarness } = await setupTest('url-permalink-flyout-button');

    await expectAsync(flyoutHarness.getPermalinkButtonLabel()).toBeResolvedTo(
      'Visit blackbaud.com',
    );
    await expectAsync(flyoutHarness.getPermalinkButtonRoute()).toBeResolvedTo(
      'http://www.blackbaud.com',
    );
  });

  it('should set up the flyout with primary action', async () => {
    const { alertSpy, flyoutHarness } = await setupTest(
      'primary-action-flyout-button',
    );

    await expectAsync(
      flyoutHarness.getPrimaryActionButtonLabel(),
    ).toBeResolvedTo('Save');

    await flyoutHarness.clickPrimaryActionButton();
    expect(alertSpy).toHaveBeenCalledOnceWith('Primary action clicked!');
  });
});
