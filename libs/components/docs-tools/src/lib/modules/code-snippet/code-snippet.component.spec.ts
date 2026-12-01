import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectAsync } from '@skyux-sdk/testing';
import { SkyCodeBlockHarness } from '@skyux/code/testing';

import { SkyDocsCodeHighlightLanguage } from '../code-highlight/code-highlight-language';

import { SkyDocsCodeSnippetComponent } from './code-snippet.component';
import { SkyDocsCodeSnippetModule } from './code-snippet.module';

describe('code-snippet.component', () => {
  let fixture: ComponentFixture<SkyDocsCodeSnippetComponent>;

  async function render(
    language: SkyDocsCodeHighlightLanguage,
  ): Promise<SkyCodeBlockHarness> {
    fixture.componentRef.setInput('code', `const foo = 'bar';`);
    fixture.componentRef.setInput('language', language);
    fixture.detectChanges();
    await fixture.whenStable();

    return await TestbedHarnessEnvironment.loader(fixture).getHarness(
      SkyCodeBlockHarness,
    );
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SkyDocsCodeSnippetModule],
    });

    fixture = TestBed.createComponent(SkyDocsCodeSnippetComponent);
  });

  for (const [language, languageName] of [
    ['css', 'CSS'],
    ['html', 'HTML'],
    ['javascript', 'JavaScript'],
    ['js', 'JavaScript'],
    ['markup', 'HTML'],
    ['scss', 'CSS'],
    ['ts', 'TypeScript'],
    ['typescript', 'TypeScript'],
  ] as const) {
    it(`should display ${language} code in a code block`, async () => {
      const codeBlock = await render(language);

      await expectAsync(codeBlock.getCode()).toBeResolvedTo(
        `const foo = 'bar';`,
      );
      await expectAsync(codeBlock.getLanguageName()).toBeResolvedTo(
        languageName,
      );
    });
  }

  it('should hide the code block header when hideToolbar is set', async () => {
    fixture.componentRef.setInput('hideToolbar', true);

    const codeBlock = await render('ts');

    await expectAsync(codeBlock.getLanguageName()).toBeResolvedTo(undefined);
  });

  it('should add a bottom margin when stacked', async () => {
    const element = fixture.nativeElement as HTMLElement;

    await render('ts');

    expect(element).not.toHaveClass('sky-margin-stacked-lg');

    fixture.componentRef.setInput('stacked', true);
    fixture.detectChanges();

    expect(element).toHaveClass('sky-margin-stacked-lg');
  });

  describe('a11y', () => {
    it('should be accessible', async () => {
      await render('ts');

      await expectAsync(fixture.nativeElement).toBeAccessible();
    });

    it('should be accessible when the header is hidden', async () => {
      fixture.componentRef.setInput('hideToolbar', true);
      await render('ts');

      await expectAsync(fixture.nativeElement).toBeAccessible();
    });
  });
});
