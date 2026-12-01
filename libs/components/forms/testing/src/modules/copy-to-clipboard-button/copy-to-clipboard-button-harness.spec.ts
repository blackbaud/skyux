import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyCopyToClipboardButton } from '@skyux/forms';

import { SkyCopyToClipboardButtonHarness } from './copy-to-clipboard-button-harness';

@Component({
  imports: [SkyCopyToClipboardButton],
  template: `
    <sky-copy-to-clipboard-button
      copyText="https://www.example.com/events/annual-gala"
      data-sky-id="test-copy-button"
      labelText="Copy URL"
    />
    <sky-copy-to-clipboard-button
      copyText="GALA-2026-0412"
      data-sky-id="other-copy-button"
    />
  `,
})
class TestComponent {}

describe('Copy to clipboard button harness', () => {
  async function setupTest(dataSkyId = 'test-copy-button'): Promise<{
    fixture: ComponentFixture<TestComponent>;
    harness: SkyCopyToClipboardButtonHarness;
  }> {
    TestBed.configureTestingModule({
      providers: [provideNoopSkyAnimations()],
    });

    const fixture = TestBed.createComponent(TestComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const harness = await loader.getHarness(
      SkyCopyToClipboardButtonHarness.with({ dataSkyId }),
    );

    return { fixture, harness };
  }

  it('should get the label text', async () => {
    const { harness } = await setupTest();

    await expectAsync(harness.getLabelText()).toBeResolvedTo('Copy URL');
  });

  it('should get the default label text', async () => {
    const { harness } = await setupTest('other-copy-button');

    await expectAsync(harness.getLabelText()).toBeResolvedTo(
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
