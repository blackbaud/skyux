import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SkySummaryActionBarHarness } from '@skyux/action-bars/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyKeyInfoHarness } from '@skyux/indicators/testing';

import { ActionBarsSummaryActionBarTabExampleComponent } from './example.component';

describe('Basic summary action bar example', () => {
  async function setupTest(): Promise<{
    harness: SkySummaryActionBarHarness;
  }> {
    const fixture = TestBed.createComponent(
      ActionBarsSummaryActionBarTabExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const harness = await loader.getHarness(
      SkySummaryActionBarHarness.with({ dataSkyId: 'donation-summary' }),
    );

    return { harness };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ActionBarsSummaryActionBarTabExampleComponent],
      providers: [provideNoopSkyAnimations(), provideRouter([])],
    });
  });

  it('should set up primary actions', async () => {
    const { harness } = await setupTest();

    const primaryActionHarness = await harness.getPrimaryAction();
    await expectAsync(primaryActionHarness.getText()).toBeResolvedTo(
      'Primary action',
    );

    const alertSpy = spyOn(window, 'alert');
    await primaryActionHarness.click();
    expect(alertSpy).toHaveBeenCalledWith('Primary action button clicked.');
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
