import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyCopyToClipboardHarness } from '@skyux/forms/testing';

import { FormsCopyToClipboardSecondaryButtonExample } from './example';

describe('Copy to clipboard as a secondary button example', () => {
  async function setupTest(): Promise<{
    copyButtonHarness: SkyCopyToClipboardHarness;
  }> {
    TestBed.configureTestingModule({
      providers: [provideNoopSkyAnimations()],
    });

    const fixture = TestBed.createComponent(
      FormsCopyToClipboardSecondaryButtonExample,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const copyButtonHarness = await loader.getHarness(
      SkyCopyToClipboardHarness.with({ dataSkyId: 'copy-event-link' }),
    );

    return { copyButtonHarness };
  }

  it('should label the Copy button for the event link', async () => {
    const { copyButtonHarness } = await setupTest();

    await expectAsync(copyButtonHarness.getAriaLabel()).toBeResolvedTo(
      'Copy event link to clipboard',
    );
  });

  it('should copy the event link and confirm it was copied', async () => {
    const { copyButtonHarness } = await setupTest();
    const writeTextSpy = spyOn(
      navigator.clipboard,
      'writeText',
    ).and.resolveTo();

    await copyButtonHarness.click();

    expect(writeTextSpy).toHaveBeenCalledOnceWith(
      'https://www.example.com/events/annual-gala',
    );
    await expectAsync(copyButtonHarness.getResultMessage()).toBeResolvedTo(
      'Copied to clipboard',
    );
  });
});
