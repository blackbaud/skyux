import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness, SkyInputBoxHarness } from '@skyux/forms/testing';
import { SkyModalInstance } from '@skyux/modals';

import { ModalContext } from './modal-context';
import { ModalComponent } from './modal.component';

describe('Modal component opened by the testing controller example', () => {
  function setupTest(): {
    loader: HarnessLoader;
    modalInstance: SkyModalInstance;
  } {
    const fixture = TestBed.createComponent(ModalComponent);

    return {
      loader: TestbedHarnessEnvironment.loader(fixture),
      modalInstance: TestBed.inject(SkyModalInstance),
    };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ModalComponent],
      providers: [
        SkyModalInstance,
        {
          provide: ModalContext,
          useValue: { data: { value1: 'Hello!' } },
        },
        provideNoopSkyAnimations(),
      ],
    });
  });

  it('should show the value passed in the modal context', async () => {
    const { loader } = setupTest();

    const inputBoxHarness = await loader.getHarness(SkyInputBoxHarness);
    const input = await inputBoxHarness.querySelector('input');

    await expectAsync(input.getProperty('value')).toBeResolvedTo('Hello!');
  });

  it('should save the modal when the save button is clicked', async () => {
    const { loader, modalInstance } = setupTest();
    const saveSpy = spyOn(modalInstance, 'save');

    const saveButton = await loader.getHarness(
      SkyButtonHarness.with({ dataSkyId: 'modal-save-button' }),
    );
    await saveButton.click();

    expect(saveSpy).toHaveBeenCalledWith({});
  });

  it('should cancel the modal when the cancel button is clicked', async () => {
    const { loader, modalInstance } = setupTest();
    const cancelSpy = spyOn(modalInstance, 'cancel');

    const cancelButton = await loader.getHarness(
      SkyButtonHarness.with({ dataSkyId: 'modal-cancel-button' }),
    );
    await cancelButton.click();

    expect(cancelSpy).toHaveBeenCalled();
  });
});
