import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness, SkyInputBoxHarness } from '@skyux/forms/testing';
import { SkyModalInstance } from '@skyux/modals';

import { ModalContext } from './modal-context';
import { ModalComponent } from './modal.component';

describe('Modal component opened by the testing controller example', () => {
  async function setupTest(): Promise<{
    getButton: (labelText: string) => Promise<SkyButtonHarness>;
    inputBoxHarness: SkyInputBoxHarness;
    modalInstance: SkyModalInstance;
  }> {
    const fixture = TestBed.createComponent(ModalComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const inputBoxHarness = await loader.getHarness(SkyInputBoxHarness);

    async function getButton(labelText: string): Promise<SkyButtonHarness> {
      const buttons = await loader.getAllHarnesses(SkyButtonHarness);
      const labels = await Promise.all(buttons.map((b) => b.getLabelText()));

      return buttons[labels.indexOf(labelText)];
    }

    return {
      getButton,
      inputBoxHarness,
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
    const { inputBoxHarness } = await setupTest();

    const input = await inputBoxHarness.querySelector('input');

    await expectAsync(input.getProperty('value')).toBeResolvedTo('Hello!');
  });

  it('should save the modal when the save button is clicked', async () => {
    const { getButton, modalInstance } = await setupTest();
    const saveSpy = spyOn(modalInstance, 'save');

    await (await getButton('Save')).click();

    expect(saveSpy).toHaveBeenCalledWith({});
  });

  it('should cancel the modal when the cancel button is clicked', async () => {
    const { getButton, modalInstance } = await setupTest();
    const cancelSpy = spyOn(modalInstance, 'cancel');

    await (await getButton('Cancel')).click();

    expect(cancelSpy).toHaveBeenCalled();
  });
});
