import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyCopyToClipboard } from '@skyux/forms';

import { SkyCopyToClipboardHarness } from './copy-to-clipboard-harness';

@Component({
  imports: [SkyCopyToClipboard],
  template: `
    <span #eventLink>https://www.example.com/events/annual-gala</span>
    <sky-copy-to-clipboard
      data-sky-id="test-copy-button"
      copyTargetDescriptor="URL"
      [copyTarget]="eventLink"
    />
    <span #confirmationCode>GALA-2026-0412</span>
    <sky-copy-to-clipboard
      buttonStyle="icon-borderless"
      data-sky-id="other-copy-button"
      [copyTarget]="confirmationCode"
    />
  `,
})
class TestComponent {}

describe('Copy to clipboard harness', () => {
  async function setupTest(dataSkyId = 'test-copy-button'): Promise<{
    harness: SkyCopyToClipboardHarness;
  }> {
    TestBed.configureTestingModule({
      providers: [provideNoopSkyAnimations()],
    });

    const fixture = TestBed.createComponent(TestComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const harness = await loader.getHarness(
      SkyCopyToClipboardHarness.with({ dataSkyId }),
    );

    return { harness };
  }

  it('should throw when no copy to clipboard component matches the data-sky-id', async () => {
    await expectAsync(setupTest('missing-copy-button')).toBeRejected();
  });

  it('should get the default button style', async () => {
    const { harness } = await setupTest();

    await expectAsync(harness.getButtonStyle()).toBeResolvedTo('default');
  });

  it('should get the icon-borderless button style', async () => {
    const { harness } = await setupTest('other-copy-button');

    await expectAsync(harness.getButtonStyle()).toBeResolvedTo(
      'icon-borderless',
    );
  });

  it('should get the accessible label', async () => {
    const { harness } = await setupTest();

    await expectAsync(harness.getAriaLabel()).toBeResolvedTo(
      'Copy URL to clipboard',
    );
  });

  it('should get the default accessible label', async () => {
    const { harness } = await setupTest('other-copy-button');

    await expectAsync(harness.getAriaLabel()).toBeResolvedTo(
      'Copy to clipboard',
    );
  });

  it('should copy the text and get the success message', async () => {
    const writeTextSpy = spyOn(
      navigator.clipboard,
      'writeText',
    ).and.resolveTo();
    const { harness } = await setupTest();

    await expectAsync(harness.getResultMessage()).toBeResolvedTo(undefined);

    await harness.click();

    expect(writeTextSpy).toHaveBeenCalledOnceWith(
      'https://www.example.com/events/annual-gala',
    );
    await expectAsync(harness.getResultMessage()).toBeResolvedTo(
      'Copied to clipboard',
    );
  });

  it('should get the failure message', async () => {
    spyOn(navigator.clipboard, 'writeText').and.rejectWith(
      new DOMException('Denied', 'NotAllowedError'),
    );
    const { harness } = await setupTest();

    await harness.click();

    await expectAsync(harness.getResultMessage()).toBeResolvedTo(
      'Copy to clipboard failed. Try copying the text manually.',
    );
  });
});
