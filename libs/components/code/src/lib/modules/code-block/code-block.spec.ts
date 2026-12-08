import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expect, expectAsync } from '@skyux-sdk/testing';

import { SkyCodeBlock } from './code-block';
import { SkyCodeBlockCopyButtonStyle } from './code-block-copy-button-style';
import { SkyCodeBlockLanguageType } from './code-block-language-type';
import { CodeBlockFixture } from './fixtures/code-block-fixture';

describe('Code block component', () => {
  let fixture: ComponentFixture<CodeBlockFixture>;

  async function render(
    inputs: Partial<{
      code: string;
      fileName: string;
      copyButtonHidden: boolean;
      copyButtonStyle: SkyCodeBlockCopyButtonStyle;
      headerHidden: boolean;
      languageType: SkyCodeBlockLanguageType;
    }>,
  ): Promise<void> {
    setInputs(inputs);
    await stabilize();
  }

  async function stabilize(): Promise<void> {
    fixture.autoDetectChanges();
    await fixture.whenStable();
  }

  function setInputs(inputs: Parameters<typeof render>[0]): void {
    const host = fixture.componentInstance;

    for (const [name, value] of Object.entries(inputs)) {
      host[name as keyof typeof inputs].set(value as never);
    }
  }

  function getCode(): HTMLElement {
    return fixture.nativeElement.querySelector(
      'pre.sky-code-block-output code',
    );
  }

  function getCopyButton(): HTMLButtonElement {
    return fixture.nativeElement.querySelector(
      '.sky-code-block-copy-button button',
    );
  }

  function getHeader(): HTMLElement | null {
    return fixture.nativeElement.querySelector('.sky-code-block-header');
  }

  function getLanguageName(): HTMLElement | null {
    return fixture.nativeElement.querySelector('.sky-code-block-language');
  }

  function getSeparator(): HTMLElement | null {
    return fixture.nativeElement.querySelector('.sky-code-block-separator');
  }

  beforeEach(() => {
    fixture = TestBed.createComponent(CodeBlockFixture);
  });

  it('should highlight the code input', async () => {
    await render({ code: 'const a = 1;', languageType: 'typescript' });

    expect(getCode().querySelector('.hljs-keyword')).toHaveText('const');
  });

  it('should normalize whitespace', async () => {
    // Blank lines at either end and the common 4-space indent are removed.
    await render({ code: '\n  \n    a\n   \n    b\n\n' });

    expect(getCode().textContent).toBe('a\n\nb');
  });

  it('should only remove leading whitespace that every line shares', async () => {
    // Tabs and spaces aren't interchangeable, so only `  ` is common here.
    await render({ code: '  \t\ta\n          b\n  c' });

    expect(getCode().textContent).toBe('\t\ta\n        b\nc');
  });

  it('should keep whitespace-only lines within the code', async () => {
    await render({ code: '    a\n      \n    b' });

    expect(getCode().textContent).toBe('a\n  \nb');
  });

  it('should not treat non-breaking spaces as indentation', async () => {
    await render({ code: ' a\n b' });

    expect(getCode().textContent).toBe(' a\n b');
  });

  it('should color CSS selectors and style Markdown emphasis', async () => {
    await render({ code: '.a #b:hover { color: red; }', languageType: 'css' });

    const selectorColor = getComputedStyle(
      getCode().querySelector('.hljs-selector-class') as HTMLElement,
    ).color;

    expect(selectorColor).not.toBe(getComputedStyle(getCode()).color);

    await render({ code: '*a* **b**', languageType: 'markdown' });

    expect(
      getComputedStyle(getCode().querySelector('.hljs-emphasis') as HTMLElement)
        .fontStyle,
    ).toBe('italic');
    expect(
      Number(
        getComputedStyle(getCode().querySelector('.hljs-strong') as HTMLElement)
          .fontWeight,
      ),
    ).toBeGreaterThan(Number(getComputedStyle(getCode()).fontWeight));
  });

  it('should show nothing for whitespace-only code', async () => {
    await render({ code: ' \n\t' });

    expect(getCode().textContent).toBe('');
  });

  it('should keep tabs and trailing spaces within the code', async () => {
    await render({ code: '\n    a:\n    \tb  \n' });

    expect(getCode().textContent).toBe('a:\n\tb  ');
  });

  it('should keep the first line indented relative to the others', async () => {
    await render({ code: '\n    first()\n  second()\n' });

    expect(getCode().textContent).toBe('  first()\nsecond()');
  });

  it('should render markup in code as text', async () => {
    const code = '<script>alert(1)</script>';

    await render({ code });

    expect(getCode().querySelector('script')).toBeNull();
    expect(getCode().textContent).toBe(code);
  });

  it('should re-highlight when languageType changes', async () => {
    await render({ code: '{ "a": 1 }', languageType: 'typescript' });
    await render({ languageType: 'json' });

    expect(getCode().querySelector('.hljs-attr')).toExist();
    expect(getLanguageName()).toHaveText('JSON');
  });

  it('should show the file name and language name', async () => {
    await render({ code: 'a', fileName: 'app.ts', languageType: 'typescript' });

    expect(
      fixture.nativeElement.querySelector('.sky-code-block-file-name'),
    ).toHaveText('app.ts');
    expect(getLanguageName()).toHaveText('TypeScript');
    expect(getSeparator()).toHaveText('-');
  });

  it('should only show the separator with a file name', async () => {
    await render({ code: 'a', languageType: 'typescript' });

    expect(getSeparator()).toBeNull();
    expect(getLanguageName()).toHaveText('TypeScript');
  });

  it('should style the header like Stache in the default theme', async () => {
    await render({ code: 'a', fileName: 'app.ts', languageType: 'typescript' });

    const fileNameStyle = getComputedStyle(
      fixture.nativeElement.querySelector('.sky-code-block-file-name'),
    );
    const separatorStyle = getComputedStyle(getSeparator() as HTMLElement);
    const languageStyle = getComputedStyle(getLanguageName() as HTMLElement);

    expect(separatorStyle.display).toBe('inline');
    expect(separatorStyle.color).toBe(fileNameStyle.color);
    expect(separatorStyle.fontStyle).toBe(fileNameStyle.fontStyle);
    expect(languageStyle.fontStyle).toBe('italic');
    expect(languageStyle.color).not.toBe(fileNameStyle.color);
  });

  it('should wrap a long file name to keep the copy button in view', async () => {
    await render({
      code: 'a',
      fileName: 'src/app/components/greeting/greeting.component.ts',
    });

    const codeBlock: HTMLElement =
      fixture.nativeElement.querySelector('sky-code-block');
    codeBlock.style.width = '200px';

    const header = getHeader() as HTMLElement;
    const button = fixture.nativeElement.querySelector(
      '.sky-code-block-copy-button',
    );

    expect(getComputedStyle(header).columnGap).toBe('5px');
    expect(button.getBoundingClientRect().right).toBeLessThanOrEqual(
      codeBlock.getBoundingClientRect().right,
    );
  });

  it('should show a secondary copy button by default', async () => {
    const defaultFixture = TestBed.createComponent(SkyCodeBlock);
    defaultFixture.componentRef.setInput('code', 'a');
    defaultFixture.componentRef.setInput('languageType', 'typescript');
    defaultFixture.autoDetectChanges();
    await defaultFixture.whenStable();

    const button: HTMLButtonElement =
      defaultFixture.nativeElement.querySelector(
        '.sky-code-block-copy-button button',
      );

    expect(button).toHaveCssClass('sky-btn-default');
    expect(button.textContent?.trim()).toBe('Copy');
  });

  it('should label the copy button with the file name', async () => {
    await render({ code: 'a', fileName: 'app.ts' });

    expect(getCopyButton().getAttribute('aria-label')).toBe(
      'Copy app.ts to clipboard',
    );
  });

  it('should describe the copy button as code when there is no file name', async () => {
    await render({ code: 'a', languageType: 'typescript' });

    expect(getCopyButton().getAttribute('aria-label')).toBe(
      'Copy code to clipboard',
    );
  });

  it('should show an icon-only copy button when copyButtonStyle is icon-borderless', async () => {
    await render({ code: 'a', copyButtonStyle: 'icon-borderless' });

    const button = getCopyButton();

    expect(button).toHaveCssClass('sky-btn-icon-borderless');
    expect(button.textContent?.trim()).toBe('');
  });

  it('should name every language type in the header', async () => {
    const names: Record<SkyCodeBlockLanguageType, string> = {
      arduino: 'Arduino',
      asciidoc: 'AsciiDoc',
      bash: 'Bash',
      csharp: 'C#',
      css: 'CSS',
      dos: 'Batch',
      gherkin: 'Gherkin',
      html: 'HTML',
      http: 'HTTP',
      java: 'Java',
      javascript: 'JavaScript',
      json: 'JSON',
      markdown: 'Markdown',
      php: 'PHP',
      plaintext: 'Plain text',
      powershell: 'PowerShell',
      python: 'Python',
      sql: 'SQL',
      typescript: 'TypeScript',
      xml: 'XML',
      yaml: 'YAML',
    };

    for (const [languageType, name] of Object.entries(names)) {
      await render({
        code: 'a',
        languageType: languageType as SkyCodeBlockLanguageType,
      });

      expect(getLanguageName()?.textContent?.trim())
        .withContext(languageType)
        .toBe(name);
    }
  });

  it('should hide the header when headerHidden is true', async () => {
    await render({ code: 'a', fileName: 'app.ts', headerHidden: true });

    expect(getHeader()).toBeNull();
  });

  it('should show the language name when the copy button is hidden', async () => {
    await render({ code: 'a', copyButtonHidden: true, languageType: 'json' });

    expect(getHeader()).toExist();
    expect(getLanguageName()).toHaveText('JSON');
  });

  it('should copy the normalized code', async () => {
    const writeTextSpy = spyOn(
      navigator.clipboard,
      'writeText',
    ).and.resolveTo();

    await render({
      code: '\n    <div>\n      <p>Hi</p>\n    </div>\n  ',
      languageType: 'html',
    });

    getCopyButton().click();
    await stabilize();

    expect(writeTextSpy).toHaveBeenCalledOnceWith('<div>\n  <p>Hi</p>\n</div>');
  });

  it('should make the code region keyboard focusable', async () => {
    await render({ code: 'a' });

    expect(
      fixture.nativeElement
        .querySelector('pre.sky-code-block-output code')
        .getAttribute('tabindex'),
    ).toBe('0');
  });

  it('should show an input-style focus ring inside the code region', async () => {
    await render({ code: 'a' });

    getCode().focus({ focusVisible: true });

    const outputStyle = getComputedStyle(
      getCode().parentElement as HTMLElement,
    );

    expect(getCode().matches(':focus-visible')).toBeTrue();
    expect(outputStyle.boxShadow).toContain(
      'rgb(0, 180, 241) 0px 0px 0px 1px inset',
    );
    expect(outputStyle.outlineColor).toBe('rgba(0, 0, 0, 0)');
    expect(outputStyle.outlineWidth).toBe('1px');
    expect(outputStyle.outlineOffset).toBe('-1px');
    expect(getComputedStyle(getCode()).clipPath).toBe('inset(1px)');
  });

  describe('a11y', () => {
    const longCode = `const message = '${'A long line that scrolls. '.repeat(20)}';`;

    it('should be accessible with a header', async () => {
      await render({
        code: longCode,
        fileName: 'message.ts',
        languageType: 'typescript',
      });

      await expectAsync(fixture.nativeElement).toBeAccessible();
    });

    it('should be accessible without a header', async () => {
      await render({ code: longCode, headerHidden: true });

      await expectAsync(fixture.nativeElement).toBeAccessible();
    });

    it('should be accessible with an icon-only copy button', async () => {
      await render({
        code: longCode,
        copyButtonStyle: 'icon-borderless',
        fileName: 'message.ts',
      });

      await expectAsync(fixture.nativeElement).toBeAccessible();
    });

    it('should be accessible with a header and no copy button', async () => {
      await render({
        code: longCode,
        fileName: 'message.ts',
        copyButtonHidden: true,
      });

      expect(getHeader()).toExist();
      expect(
        fixture.nativeElement.querySelector('.sky-code-block-copy-button'),
      ).toBeNull();
      await expectAsync(fixture.nativeElement).toBeAccessible();
    });

    describe('in modern theme', () => {
      beforeEach(() => {
        document.body.classList.add('sky-theme-modern', 'sky-theme-brand-base');
      });

      afterEach(() => {
        document.body.classList.remove(
          'sky-theme-modern',
          'sky-theme-brand-base',
        );
      });

      it('should be accessible with a header', async () => {
        await render({
          code: longCode,
          fileName: 'message.ts',
          languageType: 'typescript',
        });

        await expectAsync(fixture.nativeElement).toBeAccessible();
      });

      it('should show the input focus ring tokens inside the code region', async () => {
        document.body.classList.add('sky-theme-mode-light');
        await render({ code: 'a' });

        getCode().focus({ focusVisible: true });
        const outputStyle = getComputedStyle(
          getCode().parentElement as HTMLElement,
        );
        const boxShadow = outputStyle.boxShadow;
        const outline = [outputStyle.outlineWidth, outputStyle.outlineOffset];
        const clipPath = getComputedStyle(getCode()).clipPath;
        document.body.classList.remove('sky-theme-mode-light');

        const ringWidth = /0px 0px 0px (\d+px) inset$/.exec(boxShadow)?.[1];

        expect(boxShadow).not.toContain('rgb(0, 180, 241)');
        expect(ringWidth).toBeDefined();
        expect(clipPath).toBe(`inset(${ringWidth})`);
        expect(outline).toEqual([`${ringWidth}`, `-${ringWidth}`]);
      });

      it('should style Markdown emphasis and strong text with the font tokens', async () => {
        await render({ code: '*a* **b**', languageType: 'markdown' });

        expect(
          getComputedStyle(
            getCode().querySelector('.hljs-emphasis') as HTMLElement,
          ).fontStyle,
        ).toBe('italic');
        expect(
          getComputedStyle(
            getCode().querySelector('.hljs-strong') as HTMLElement,
          ).fontWeight,
        ).toBe('700');
      });

      it('should separate the file name and language name with a dash', async () => {
        await render({
          code: 'a',
          fileName: 'app.ts',
          languageType: 'typescript',
        });

        expect(getComputedStyle(getSeparator() as HTMLElement).display).toBe(
          'inline',
        );
        expect(
          getComputedStyle(getLanguageName() as HTMLElement).fontStyle,
        ).toBe('normal');
      });
    });
  });
});
