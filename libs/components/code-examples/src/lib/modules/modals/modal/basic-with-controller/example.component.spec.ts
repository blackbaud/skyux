import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness, SkyInputBoxHarness } from '@skyux/forms/testing';
import {
  SkyModalTestingController,
  SkyModalTestingModule,
} from '@skyux/modals/testing';

import { ModalsModalBasicWithControllerExampleComponent } from './example.component';
import { ModalComponent } from './modal.component';

describe('Modal example using testing controller', () => {
  async function setupTest(): Promise<{
    modalController: SkyModalTestingController;
    openButton: SkyButtonHarness;
  }> {
    const fixture = TestBed.createComponent(
      ModalsModalBasicWithControllerExampleComponent,
    );
    const modalController = TestBed.inject(SkyModalTestingController);
    const openButton =
      await TestbedHarnessEnvironment.loader(fixture).getHarness(
        SkyButtonHarness,
      );

    return { modalController, openButton };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        SkyModalTestingModule,
        ModalsModalBasicWithControllerExampleComponent,
      ],
    });
  });

  it('should expect a modal to be open, close it, and expect none', async () => {
    const { modalController, openButton } = await setupTest();

    await openButton.click();

    modalController.expectCount(1);
    modalController.expectOpen(ModalComponent);
    modalController.closeTopModal({
      data: {},
      reason: 'save',
    });
    modalController.expectNone();
  });
});

describe('Modal example using the modal service', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ModalsModalBasicWithControllerExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should open the modal with the value from its context', async () => {
    const fixture = TestBed.createComponent(
      ModalsModalBasicWithControllerExampleComponent,
    );
    const openButton =
      await TestbedHarnessEnvironment.loader(fixture).getHarness(
        SkyButtonHarness,
      );

    await openButton.click();

    const inputBoxHarness =
      await TestbedHarnessEnvironment.documentRootLoader(fixture).getHarness(
        SkyInputBoxHarness,
      );
    const input = await inputBoxHarness.querySelector('input');

    await expectAsync(input.getProperty('value')).toBeResolvedTo('Hello!');
  });
});
