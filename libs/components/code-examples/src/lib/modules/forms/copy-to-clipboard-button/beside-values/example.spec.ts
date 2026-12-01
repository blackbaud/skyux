import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyCopyToClipboardButtonHarness } from '@skyux/forms/testing';

import { FormsCopyToClipboardButtonBesideValuesExample } from './example';

describe('Copy to clipboard buttons beside values example', () => {
  async function setupTest(dataSkyId: string): Promise<{
    copyButtonHarness: SkyCopyToClipboardButtonHarness;
  }> {
    TestBed.configureTestingModule({
      providers: [provideNoopSkyAnimations()],
    });

    const fixture = TestBed.createComponent(
      FormsCopyToClipboardButtonBesideValuesExample,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const copyButtonHarness = await loader.getHarness(
      SkyCopyToClipboardButtonHarness.with({ dataSkyId }),
    );

    return { copyButtonHarness };
  }

  it('should copy the event link', async () => {
    const { copyButtonHarness } = await setupTest('copy-event-link');
    const writeTextSpy = spyOn(
      navigator.clipboard,
      'writeText',
    ).and.resolveTo();

    await expectAsync(copyButtonHarness.getLabelText()).toBeResolvedTo(
      'Copy event link',
    );

    await copyButtonHarness.click();

    expect(writeTextSpy).toHaveBeenCalledOnceWith(
      'https://www.example.com/events/annual-gala',
    );
    await expectAsync(copyButtonHarness.getResultMessage()).toBeResolvedTo(
      'Copied to clipboard',
    );
  });

  it('should tell the user to copy the confirmation code manually when copying fails', async () => {
    const { copyButtonHarness } = await setupTest('copy-confirmation-code');
    spyOn(navigator.clipboard, 'writeText').and.rejectWith(
      new DOMException('Denied', 'NotAllowedError'),
    );

    await copyButtonHarness.click();

    await expectAsync(copyButtonHarness.getResultMessage()).toBeResolvedTo(
      'Copy to clipboard failed. Try copying the text manually.',
    );
  });
});
