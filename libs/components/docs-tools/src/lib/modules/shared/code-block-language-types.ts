import { type SkyCodeBlockLanguageType } from '@skyux/code';

/**
 * Maps file extensions and manifest example languages to code block languages.
 * Code block has no SCSS grammar, so SCSS uses CSS.
 * @internal
 */
export const CODE_BLOCK_LANGUAGE_TYPES = {
  css: 'css',
  html: 'html',
  javascript: 'javascript',
  js: 'javascript',
  markup: 'html',
  scss: 'css',
  ts: 'typescript',
  typescript: 'typescript',
} as const satisfies Record<string, SkyCodeBlockLanguageType>;

/**
 * @internal
 */
export function getCodeBlockLanguageType(
  name: string,
): SkyCodeBlockLanguageType {
  if (!Object.hasOwn(CODE_BLOCK_LANGUAGE_TYPES, name)) {
    throw new Error(`Value "${name}" is not a supported language type.`);
  }

  return CODE_BLOCK_LANGUAGE_TYPES[
    name as keyof typeof CODE_BLOCK_LANGUAGE_TYPES
  ];
}
