import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { SkySummaryActionBarHarness } from '@skyux/action-bars/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyKeyInfoHarness } from '@skyux/indicators/testing';
import { SkyModalInstance } from '@skyux/modals';

import { ModalComponent } from './modal.component';

describe('Modal summary action bar example', () => {
  async function setupTest(): Promise<{
    harness: SkySummaryActionBarHarness;
  }> {
    const fixture = TestBed.createComponent(ModalComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const harness = await loader.getHarness(
      SkySummaryActionBarHarness.with({ dataSkyId: 'donation-summary' }),
    );

    return { harness };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ModalComponent],
      providers: [SkyModalInstance, provideNoopSkyAnimations()],
    });
  });

  it('should set up primary actions', async () => {
    const { harness } = await setupTest();

    const primaryActionHarness = await harness.getPrimaryAction();
    await expectAsync(primaryActionHarness.getText()).toBeResolvedTo(
      'Primary action',
    );

    const saveSpy = spyOn(TestBed.inject(SkyModalInstance), 'save');
    await primaryActionHarness.click();
    expect(saveSpy).toHaveBeenCalled();
  });

  it('should set up secondary actions', async () => {
    const { harness } = await setupTest();

    const secondaryActions = await harness.getSecondaryActions();
    const actions = await secondaryActions.getActions();
    expect(actions.length).toBe(2);

    const alertSpy = spyOn(window, 'alert');

    await actions[1].click();
    expect(alertSpy).toHaveBeenCalledWith('Secondary action 2 button clicked.');

    const secondaryAction = await secondaryActions.getAction({
      dataSkyId: 'secondary-action',
    });
    await secondaryAction.click();
    expect(alertSpy).toHaveBeenCalledWith('Secondary action button clicked.');
  });

  it('should set up the summary', async () => {
    const { harness } = await setupTest();

    const summary = await harness.getSummary();
    const keyInfos = await summary.queryHarnesses(SkyKeyInfoHarness);
    expect(keyInfos.length).toBe(3);
  });
});
