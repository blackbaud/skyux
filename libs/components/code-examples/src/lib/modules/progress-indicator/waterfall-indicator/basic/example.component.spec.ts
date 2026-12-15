import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness } from '@skyux/forms/testing';
import { SkyProgressIndicatorHarness } from '@skyux/progress-indicator/testing';

import { ProgressIndicatorWaterfallIndicatorBasicExampleComponent } from './example.component';

describe('Basic passive progress indicator example', () => {
  async function setupTest(options: { dataSkyId: string }): Promise<{
    harness: SkyProgressIndicatorHarness;
    fixture: ComponentFixture<ProgressIndicatorWaterfallIndicatorBasicExampleComponent>;
    loader: HarnessLoader;
  }> {
    const fixture = TestBed.createComponent(
      ProgressIndicatorWaterfallIndicatorBasicExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const harness = await loader.getHarness(
      SkyProgressIndicatorHarness.with({ dataSkyId: options.dataSkyId }),
    );

    fixture.detectChanges();
    await fixture.whenStable();

    return { harness, fixture, loader };
  }

  async function getButtonLabels(loader: HarnessLoader): Promise<string[]> {
    const buttons = await loader.getAllHarnesses(SkyButtonHarness);

    return await Promise.all(buttons.map((button) => button.getLabelText()));
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should have the initial progress set', async () => {
    const { harness } = await setupTest({
      dataSkyId: 'example-progress-indicator',
    });

    await expectAsync(harness.getTitle()).toBeResolvedTo(
      'Set up my connection',
    );

    const items = await harness.getItems();

    expect(items.length).toBe(4);

    const configureStep = harness.getItem({
      dataSkyId: 'configure-connection',
    });
    await expectAsync((await configureStep).getTitle()).toBeResolvedTo(
      'Configure connection',
    );
  });

  it('should reset connection setup', async () => {
    const { harness } = await setupTest({
      dataSkyId: 'example-progress-indicator',
    });

    await harness.clickResetButton();
    const firstStep = (await harness.getItems())[0];
    await expectAsync(firstStep.isCompleted()).toBeResolvedTo(false);
  });

  it('should show the actions for the starting step', async () => {
    const { loader } = await setupTest({
      dataSkyId: 'example-progress-indicator',
    });

    await expectAsync(getButtonLabels(loader)).toBeResolvedTo([
      'Edit connection',
      'Change server',
      'Test connection',
    ]);
  });

  it('should progress to the next step when the user submits the modal', async () => {
    const { fixture, loader } = await setupTest({
      dataSkyId: 'example-progress-indicator',
    });

    const testConnectionButton = await loader.getHarness(
      SkyButtonHarness.with({ dataSkyId: 'test-connection-button' }),
    );
    await testConnectionButton.click();

    const submitButton = await TestbedHarnessEnvironment.documentRootLoader(
      fixture,
    ).getHarness(SkyButtonHarness.with({ dataSkyId: 'modal-submit-button' }));
    await submitButton.click();

    fixture.detectChanges();
    await fixture.whenStable();

    await expectAsync(getButtonLabels(loader)).toBeResolvedTo([
      'Edit connection',
      'Change server',
      'Retest connection',
      'Turn on',
    ]);
  });
});
