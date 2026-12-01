import { type SkyCodeBlockLanguageType } from '@skyux/code';

/**
 * @internal
 */
export const SKY_DOCS_CODE_HIGHLIGHT_LANGUAGES = [
  'html',
  'markup',
  'javascript',
  'js',
  'css',
  'scss',
  'typescript',
  'ts',
] as const;

/**
 * @internal
 */
export type SkyDocsCodeHighlightLanguage =
  (typeof SKY_DOCS_CODE_HIGHLIGHT_LANGUAGES)[number];

/**
 * Maps docs-tools language names to the code block's. Code block has no SCSS
 * grammar, so SCSS uses CSS.
 * @internal
 */
export const CODE_BLOCK_LANGUAGE_TYPES: Record<
  SkyDocsCodeHighlightLanguage,
  SkyCodeBlockLanguageType
> = {
  html: 'html',
  markup: 'html',
  javascript: 'javascript',
  js: 'javascript',
  css: 'css',
  scss: 'css',
  typescript: 'typescript',
  ts: 'typescript',
};

/**
 * @internal
 */
export function assertCodeHighlightLanguage(
  value: string | undefined,
): asserts value is SkyDocsCodeHighlightLanguage {
  if (
    !SKY_DOCS_CODE_HIGHLIGHT_LANGUAGES.includes(
      value as SkyDocsCodeHighlightLanguage,
    )
  ) {
    throw new Error(`Value "${value}" is not a supported language type.`);
  }
}
