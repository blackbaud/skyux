import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyCopyToClipboardHarness } from '@skyux/forms/testing';

import { FormsCopyToClipboardBorderlessIconButtonExample } from './example';

describe('Copy to clipboard as a borderless icon button example', () => {
  async function setupTest(dataSkyId: string): Promise<{
    copyButtonHarness: SkyCopyToClipboardHarness;
  }> {
    TestBed.configureTestingModule({
      providers: [provideNoopSkyAnimations()],
    });

    const fixture = TestBed.createComponent(
      FormsCopyToClipboardBorderlessIconButtonExample,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const copyButtonHarness = await loader.getHarness(
      SkyCopyToClipboardHarness.with({ dataSkyId }),
    );

    return { copyButtonHarness };
  }

  it('should copy the event link', async () => {
    const { copyButtonHarness } = await setupTest('copy-event-link');
    const writeTextSpy = spyOn(
      navigator.clipboard,
      'writeText',
    ).and.resolveTo();

    await expectAsync(copyButtonHarness.getAriaLabel()).toBeResolvedTo(
      'Copy event link to clipboard',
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
