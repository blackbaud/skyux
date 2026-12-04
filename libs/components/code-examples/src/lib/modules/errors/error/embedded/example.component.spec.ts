import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { SkyErrorType } from '@skyux/errors';
import { SkyErrorHarness } from '@skyux/errors/testing';

import { ErrorsErrorEmbeddedExampleComponent } from './example.component';

describe('Embedded error example', () => {
  async function setupTest(): Promise<{ loader: HarnessLoader }> {
    const fixture = TestBed.createComponent(
      ErrorsErrorEmbeddedExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    fixture.detectChanges();
    await fixture.whenStable();

    return { loader };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ErrorsErrorEmbeddedExampleComponent],
    });
  });

  it('should display the errors for each error type', async () => {
    const { loader } = await setupTest();

    async function validate(
      dataSkyId: string,
      expectedErrorType: SkyErrorType,
      expectedActionText: string,
    ): Promise<void> {
      const harness = await loader.getHarness(
        SkyErrorHarness.with({ dataSkyId }),
      );

      await expectAsync(harness.getErrorType()).toBeResolvedTo(
        expectedErrorType,
      );
      await expectAsync(harness.getActionButtonText()).toBeResolvedTo(
        expectedActionText,
      );
    }

    await validate('broken-error', 'broken', 'Try again');
    await validate('not-found-error', 'notfound', 'Go back');
    await validate('construction-error', 'construction', 'Go back');
    await validate('security-error', 'security', 'Go back');
  });

  it('should display a custom error with a custom image', async () => {
    const { loader } = await setupTest();

    const harness = await loader.getHarness(
      SkyErrorHarness.with({ dataSkyId: 'custom-image-error' }),
    );

    await expectAsync(harness.getTitle()).toBeResolvedTo(
      'Custom error with a custom image.',
    );
    await expectAsync(harness.getDescription()).toBeResolvedTo(
      'Custom description.',
    );
    await expectAsync(harness.hasImage()).toBeResolvedTo(true);
  });

  it('should display a custom error with a default image', async () => {
    const { loader } = await setupTest();

    const harness = await loader.getHarness(
      SkyErrorHarness.with({ dataSkyId: 'custom-text-error' }),
    );

    await expectAsync(harness.getErrorType()).toBeResolvedTo('broken');
    await expectAsync(harness.getTitle()).toBeResolvedTo(
      'Custom error with a default image.',
    );
    await expectAsync(harness.getDescription()).toBeResolvedTo(
      'Custom description.',
    );
    await expectAsync(harness.hasImage()).toBeResolvedTo(true);
  });

  it('should run the custom action when the user clicks an action button', async () => {
    const { loader } = await setupTest();
    const alertSpy = spyOn(window, 'alert');

    const harness = await loader.getHarness(
      SkyErrorHarness.with({ dataSkyId: 'broken-error' }),
    );

    await harness.clickActionButton();

    expect(alertSpy).toHaveBeenCalledWith('action clicked!');
  });
});
