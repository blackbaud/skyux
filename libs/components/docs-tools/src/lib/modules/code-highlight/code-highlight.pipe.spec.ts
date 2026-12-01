import { TestBed } from '@angular/core/testing';

import { SkyDocsCodeHighlightPipe } from './code-highlight.pipe';

describe('Code highlight pipe', () => {
  let pipe: SkyDocsCodeHighlightPipe;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SkyDocsCodeHighlightPipe],
    });

    pipe = TestBed.inject(SkyDocsCodeHighlightPipe);
  });

  for (const language of [
    'css',
    'html',
    'javascript',
    'js',
    'markup',
    'scss',
    'ts',
    'typescript',
  ] as const) {
    it(`should highlight ${language} code`, () => {
      expect(pipe.transform('a', language)).toBeTruthy();
    });
  }

  it('should wrap tokens in highlight.js spans', () => {
    expect(pipe.transform(`const foo = 'bar';`, 'ts')).toBe(
      `<span class="hljs-keyword">const</span> foo = <span class="hljs-string">&#x27;bar&#x27;</span>;`,
    );
  });
});
