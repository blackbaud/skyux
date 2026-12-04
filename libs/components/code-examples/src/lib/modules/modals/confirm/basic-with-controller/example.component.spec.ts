import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkyButtonHarness } from '@skyux/forms/testing';
import {
  SkyConfirmTestingController,
  SkyConfirmTestingModule,
} from '@skyux/modals/testing';

import { ModalsConfirmBasicWithControllerExampleComponent } from './example.component';

describe('Testing with SkyConfirmTestingController', () => {
  async function setupTest(): Promise<{
    confirmController: SkyConfirmTestingController;
    fixture: ComponentFixture<ModalsConfirmBasicWithControllerExampleComponent>;
    openButton: SkyButtonHarness;
  }> {
    const confirmController = TestBed.inject(SkyConfirmTestingController);
    const fixture = TestBed.createComponent(
      ModalsConfirmBasicWithControllerExampleComponent,
    );
    const openButton =
      await TestbedHarnessEnvironment.loader(fixture).getHarness(
        SkyButtonHarness,
      );

    return { confirmController, fixture, openButton };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        SkyConfirmTestingModule,
        ModalsConfirmBasicWithControllerExampleComponent,
      ],
    });
  });

  it('should click "OK" on a confirmation dialog', async () => {
    const { confirmController, fixture, openButton } = await setupTest();

    await openButton.click();

    confirmController.expectOpen({
      message: 'Are you sure?',
    });

    confirmController.ok();
    confirmController.expectNone();

    expect(fixture.componentInstance.selectedAction()).toEqual('ok');
  });

  it('should cancel the confirmation dialog', async () => {
    const { confirmController, fixture, openButton } = await setupTest();

    await openButton.click();

    confirmController.expectOpen({
      message: 'Are you sure?',
    });

    confirmController.cancel();
    confirmController.expectNone();

    expect(fixture.componentInstance.selectedAction()).toEqual('cancel');
  });
});
