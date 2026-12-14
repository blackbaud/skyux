import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkyCodeBlock, SkyCodeBlockLanguageType } from '@skyux/code';

import { SkyCodeBlockHarness } from './code-block-harness';

@Component({
  imports: [SkyCodeBlock],
  template: `
    <sky-code-block
      data-sky-id="test-code-block"
      [code]="code()"
      [copyButtonHidden]="copyButtonHidden()"
      [labelText]="labelText()"
      [languageType]="languageType()"
    />
    <sky-code-block
      data-sky-id="other-code-block"
      code="a"
      labelText="Other"
      languageType="plaintext"
    />
  `,
})
class TestComponent {
  public readonly code = signal('const a = 1;');
  public readonly copyButtonHidden = signal(false);
  public readonly labelText = signal('app.ts');
  public readonly languageType = signal<SkyCodeBlockLanguageType>('typescript');
}

describe('Code block harness', () => {
  async function setupTest(): Promise<{
    fixture: ComponentFixture<TestComponent>;
    harness: SkyCodeBlockHarness;
  }> {
    const fixture = TestBed.createComponent(TestComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const harness = await loader.getHarness(
      SkyCodeBlockHarness.with({ dataSkyId: 'test-code-block' }),
    );

    return { fixture, harness };
  }

  it('should get the code', async () => {
    const { harness } = await setupTest();

    await expectAsync(harness.getCode()).toBeResolvedTo('const a = 1;');
  });

  it('should keep the indentation of the code', async () => {
    const { fixture, harness } = await setupTest();

    fixture.componentInstance.code.set('\n    if (a) {\n  b();\n    }\n');

    await expectAsync(harness.getCode()).toBeResolvedTo(
      '  if (a) {\nb();\n  }',
    );
  });

  it('should get the label text', async () => {
    const { fixture, harness } = await setupTest();

    await expectAsync(harness.getLabelText()).toBeResolvedTo('app.ts');

    fixture.componentInstance.labelText.set('Install command');

    await expectAsync(harness.getLabelText()).toBeResolvedTo('Install command');
  });

  it('should get the language name', async () => {
    const { fixture, harness } = await setupTest();

    await expectAsync(harness.getLanguageName()).toBeResolvedTo('TypeScript');

    fixture.componentInstance.languageType.set('plaintext');

    await expectAsync(harness.getLanguageName()).toBeResolvedTo('Plain text');
  });

  it('should click the copy button', async () => {
    const { harness } = await setupTest();
    const writeTextSpy = spyOn(
      navigator.clipboard,
      'writeText',
    ).and.resolveTo();

    await harness.clickCopyButton();

    expect(writeTextSpy).toHaveBeenCalledOnceWith('const a = 1;');
  });

  it('should throw when clicking a hidden copy button', async () => {
    const { fixture, harness } = await setupTest();

    fixture.componentInstance.copyButtonHidden.set(true);

    await expectAsync(harness.clickCopyButton()).toBeRejectedWithError(
      'The code cannot be copied because the copy button is hidden.',
    );
  });

  it('should get a code block by its data-sky-id', async () => {
    const fixture = TestBed.createComponent(TestComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const harness = await loader.getHarness(
      SkyCodeBlockHarness.with({ dataSkyId: 'other-code-block' }),
    );

    await expectAsync(harness.getCode()).toBeResolvedTo('a');
    await expectAsync(
      loader.getHarness(SkyCodeBlockHarness.with({ dataSkyId: 'missing' })),
    ).toBeRejected();
  });
});
