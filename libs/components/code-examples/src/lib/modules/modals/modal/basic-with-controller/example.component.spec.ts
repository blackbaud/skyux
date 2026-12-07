import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { SkyButtonHarness } from '@skyux/forms/testing';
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
