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

  it('should copy the authorization URL', async () => {
    const { copyButtonHarness } = await setupTest('copy-authorization-url');
    const writeTextSpy = spyOn(
      navigator.clipboard,
      'writeText',
    ).and.resolveTo();

    await expectAsync(copyButtonHarness.getLabelText()).toBeResolvedTo(
      'Copy authorization URL',
    );

    await copyButtonHarness.click();

    expect(writeTextSpy).toHaveBeenCalledOnceWith(
      'https://app.blackbaud.com/oauth/authorize',
    );
    await expectAsync(copyButtonHarness.getResultMessage()).toBeResolvedTo(
      'Copied to clipboard',
    );
  });

  it('should tell the user to copy the client ID manually when copying fails', async () => {
    const { copyButtonHarness } = await setupTest('copy-client-id');
    spyOn(navigator.clipboard, 'writeText').and.rejectWith(
      new DOMException('Denied', 'NotAllowedError'),
    );

    await copyButtonHarness.click();

    await expectAsync(copyButtonHarness.getResultMessage()).toBeResolvedTo(
      'Copy to clipboard failed. Try copying the text manually.',
    );
  });
});
