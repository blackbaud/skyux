import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness } from '@skyux/forms/testing';
import { SkyToastType } from '@skyux/toast';
import { SkyToasterHarness } from '@skyux/toast/testing';

import { ToastBasicExampleComponent } from './example.component';

describe('Basic toast example', () => {
  let fixture: ComponentFixture<ToastBasicExampleComponent>;
  let loader: HarnessLoader;
  let rootLoader: HarnessLoader;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ToastBasicExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });

    fixture = TestBed.createComponent(ToastBasicExampleComponent);
    loader = TestbedHarnessEnvironment.loader(fixture);
    rootLoader = TestbedHarnessEnvironment.documentRootLoader(fixture);
  });

  async function clickButton(
    dataSkyId: 'close-all-button' | 'open-toast-button',
  ): Promise<void> {
    const button = await loader.getHarness(
      SkyButtonHarness.with({ dataSkyId }),
    );

    await button.click();
  }

  async function setupTest(): Promise<{
    toasterHarness: SkyToasterHarness;
  }> {
    await clickButton('open-toast-button');

    const toasterHarness: SkyToasterHarness =
      await rootLoader.getHarness(SkyToasterHarness);

    return { toasterHarness };
  }

  it('should open success toasts', async () => {
    const { toasterHarness } = await setupTest();

    await clickButton('open-toast-button');

    await expectAsync(toasterHarness.getNumberOfToasts()).toBeResolvedTo(2);

    const toast = await toasterHarness.getToastByMessage(
      'This is a sample toast message.',
    );

    await expectAsync(toast.getType()).toBeResolvedTo(SkyToastType.Success);
  });

  it('should close all toasts', async () => {
    await clickButton('open-toast-button');
    await clickButton('close-all-button');

    await expectAsync(rootLoader.getHarness(SkyToasterHarness)).toBeRejected();
  });
});
