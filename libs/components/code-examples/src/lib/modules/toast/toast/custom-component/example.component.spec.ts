import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness } from '@skyux/forms/testing';
import { SkyToastType } from '@skyux/toast';
import { SkyToasterHarness } from '@skyux/toast/testing';

import { CustomToastHarness } from './custom-toast-harness';
import { ToastCustomComponentExampleComponent } from './example.component';

describe('Custom component toast demo', () => {
  let fixture: ComponentFixture<ToastCustomComponentExampleComponent>;
  let loader: HarnessLoader;
  let rootLoader: HarnessLoader;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ToastCustomComponentExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });

    fixture = TestBed.createComponent(ToastCustomComponentExampleComponent);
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

  it('should open custom component in toast', async () => {
    const { toasterHarness } = await setupTest();

    const toasts = await toasterHarness.getToasts();
    const customHarness = await toasts[0].queryHarness(CustomToastHarness);

    await expectAsync(toasts[0].getType()).toBeResolvedTo(SkyToastType.Success);
    await expectAsync(customHarness.getText()).toBeResolvedTo(
      'Custom message: This toast has embedded a custom component for its content.',
    );
  });

  it('should close all toasts', async () => {
    await clickButton('open-toast-button');
    await clickButton('close-all-button');

    await expectAsync(rootLoader.getHarness(SkyToasterHarness)).toBeRejected();
  });
});
