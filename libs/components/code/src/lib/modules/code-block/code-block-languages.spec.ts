// cspell:ignore asciidoc gherkin
import { SkyCodeBlockLanguageType } from './code-block-language-type';
import { highlightCodeBlock } from './code-block-languages';

describe('Code block languages', () => {
  it('should highlight a supported language', () => {
    expect(highlightCodeBlock('const a = 1;', 'typescript')).toContain(
      '<span class="hljs-keyword">const</span>',
    );
  });

  it('should highlight every language type', () => {
    const languageTypes: SkyCodeBlockLanguageType[] = [
      'arduino',
      'asciidoc',
      'bash',
      'csharp',
      'css',
      'dos',
      'gherkin',
      'html',
      'http',
      'java',
      'javascript',
      'json',
      'markdown',
      'php',
      'plaintext',
      'powershell',
      'python',
      'sql',
      'typescript',
      'xml',
      'yaml',
    ];

    for (const languageType of languageTypes) {
      expect(() => highlightCodeBlock('a', languageType))
        .withContext(languageType)
        .not.toThrow();
    }
  });

  it('should highlight html as markup', () => {
    expect(highlightCodeBlock('<p>a</p>', 'html')).toContain('hljs-tag');
  });

  it('should highlight languages embedded in another language', () => {
    expect(
      highlightCodeBlock('<script>const a = 1;</script>', 'xml'),
    ).toContain('<span class="hljs-keyword">const</span>');
  });

  it('should escape the code', () => {
    expect(highlightCodeBlock('a < b && c', 'plaintext')).toBe(
      'a &lt; b &amp;&amp; c',
    );
  });
});
