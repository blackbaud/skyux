import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyFlyoutHarness } from '@skyux/flyout/testing';
import { SkyButtonHarness } from '@skyux/forms/testing';

import { FlyoutBasicExampleComponent } from './example.component';

describe('Basic flyout example', () => {
  async function setupTest(): Promise<{
    flyoutHarness: SkyFlyoutHarness;
    fixture: ComponentFixture<FlyoutBasicExampleComponent>;
  }> {
    await TestBed.configureTestingModule({
      imports: [FlyoutBasicExampleComponent],
      providers: [provideNoopSkyAnimations()],
    }).compileComponents();

    const fixture = TestBed.createComponent(FlyoutBasicExampleComponent);
    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);

    const openButton = await TestbedHarnessEnvironment.loader(
      fixture,
    ).getHarness(
      SkyButtonHarness.with({ dataSkyId: 'custom-width-flyout-button' }),
    );
    await openButton.click();

    const flyoutHarness: SkyFlyoutHarness =
      await loader.getHarness(SkyFlyoutHarness);

    return { flyoutHarness, fixture };
  }

  it('should set up the flyout', async () => {
    const { flyoutHarness } = await setupTest();

    await expectAsync(flyoutHarness.getAriaLabelledBy()).toBeResolvedTo(
      'flyout-title',
    );
    await expectAsync(flyoutHarness.getFlyoutWidth()).toBeResolvedTo(350);
    await expectAsync(flyoutHarness.getFlyoutMinWidth()).toBeResolvedTo(200);
    await expectAsync(flyoutHarness.getFlyoutMaxWidth()).toBeResolvedTo(500);

    await flyoutHarness.closeFlyout();
  });
});
