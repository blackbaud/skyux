import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyErrorModalHarness } from '@skyux/errors/testing';
import { SkyButtonHarness } from '@skyux/forms/testing';

import { ErrorsErrorModalExampleComponent } from './example.component';

describe('Error modal example', () => {
  async function setupTest(): Promise<{
    loader: HarnessLoader;
    rootLoader: HarnessLoader;
  }> {
    const fixture = TestBed.createComponent(ErrorsErrorModalExampleComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const rootLoader = TestbedHarnessEnvironment.documentRootLoader(fixture);

    fixture.detectChanges();
    await fixture.whenStable();

    return { loader, rootLoader };
  }

  async function openErrorModal(
    loader: HarnessLoader,
    rootLoader: HarnessLoader,
  ): Promise<SkyErrorModalHarness> {
    const button = await loader.getHarness(
      SkyButtonHarness.with({ dataSkyId: 'open-error-modal-button' }),
    );

    await button.click();

    return await rootLoader.getHarness(SkyErrorModalHarness);
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ErrorsErrorModalExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should open an error modal when the user clicks the button', async () => {
    const { loader, rootLoader } = await setupTest();

    const errorModal = await openErrorModal(loader, rootLoader);

    await expectAsync(errorModal.getTitle()).toBeResolvedTo(
      'Something went wrong.',
    );
    await expectAsync(errorModal.getDescription()).toBeResolvedTo(
      'Close the modal, and come back later.',
    );
    await expectAsync(errorModal.getCloseText()).toBeResolvedTo('Close');
  });

  it('should close the error modal when the user clicks the close button', async () => {
    const { loader, rootLoader } = await setupTest();

    const errorModal = await openErrorModal(loader, rootLoader);

    await errorModal.clickCloseButton();

    await expectAsync(
      rootLoader.getHarnessOrNull(SkyErrorModalHarness),
    ).toBeResolvedTo(null);
  });
});
