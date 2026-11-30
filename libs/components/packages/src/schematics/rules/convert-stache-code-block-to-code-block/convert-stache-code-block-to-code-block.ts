// cspell:ignore asciidoc adoc gherkin jsonl languagetype mathml notepad plsql pwsh ssml xml1
import {
  Rule,
  SchematicContext,
  Tree,
  UpdateRecorder,
} from '@angular-devkit/schematics';
import ts from 'typescript';

import {
  removeUnusedPackageDependency,
  swapPackageDependency,
} from '../../utility/dependencies';
import { logOnce } from '../../utility/log-once';
import {
  ElementWithLocation,
  getElementsByTagName,
  parseTemplate,
} from '../../utility/template';
import { hasUnconvertibleUsage } from '../../utility/typescript/has-unconvertible-usage';
import { isModuleUsedByFile } from '../../utility/typescript/is-module-used-by-file';
import {
  getInlineTemplates,
  isImportedFromPackage,
  parseSourceFile,
} from '../../utility/typescript/ng-ast';
import { removeClassReference } from '../../utility/typescript/remove-class-reference';
import { swapModuleForStandalone } from '../../utility/typescript/swap-module-for-standalone';
import { visitProjectFiles } from '../../utility/visit-project-files';

const STACHE_PACKAGE = '@blackbaud/skyux-lib-code-block';
const STACHE_CLASS_NAME = 'SkyCodeBlockModule';
const SKYUX_PACKAGE = '@skyux/code';
const SKYUX_CLASS_NAME = 'SkyCodeBlock';
const TAG = 'sky-code-block';
const FALLBACK_LANGUAGE = 'plaintext';
// The closest public spacing class to Stache's 30px bottom margin, which
// `SkyCodeBlock` doesn't have.
const MARGIN_CLASS = 'sky-theme-margin-bottom-xl';

// `SkyCodeBlockLanguageType` from `@skyux/code`.
const LANGUAGE_TYPES = [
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

// Prism names and aliases that Stache accepted, plus other values found in
// Stache code blocks, keyed in lowercase. A `Map`, so inherited names such as
// `constructor` are not found.
const LANGUAGE_TYPE_ALIASES = new Map(
  Object.entries({
    adoc: 'asciidoc',
    atom: 'xml',
    bat: 'dos',
    batch: 'dos',
    'c#': 'csharp',
    cmd: 'dos',
    cs: 'csharp',
    https: 'http',
    ino: 'arduino',
    js: 'javascript',
    jsonl: 'json',
    markup: 'html',
    mathml: 'xml',
    md: 'markdown',
    none: 'plaintext',
    note: 'plaintext',
    notepad: 'plaintext',
    plain: 'plaintext',
    plsql: 'sql',
    ps: 'powershell',
    ps1: 'powershell',
    pwsh: 'powershell',
    py: 'python',
    rss: 'xml',
    scss: 'css',
    sh: 'bash',
    shell: 'bash',
    ssml: 'xml',
    svg: 'xml',
    text: 'plaintext',
    ts: 'typescript',
    txt: 'plaintext',
    xml1: 'xml',
    yml: 'yaml',
    zsh: 'bash',
  }),
);

// Stache's inputs had no boolean transform, so a bare attribute was `''`
// (false) and `"false"` was true. `SkyCodeBlock` reads both the other way.
const BOOLEAN_INPUTS = ['hideCopyToClipboard', 'hideHeader'];

// Through a named import, an alias, a namespace import or a re-export.
function usesSkyCodeBlock(source: ts.SourceFile): boolean {
  return (
    isImportedFromPackage(source, SKYUX_CLASS_NAME, SKYUX_PACKAGE) ||
    hasUnconvertibleUsage(source, SKYUX_PACKAGE, [SKYUX_CLASS_NAME])
  );
}

function isTypescriptFile(filePath: string): boolean {
  return filePath.endsWith('.ts') && !filePath.endsWith('.d.ts');
}

function replaceAttribute(
  recorder: UpdateRecorder,
  offset: number,
  location: { startOffset: number; endOffset: number },
  text: string,
): void {
  recorder.remove(
    offset + location.startOffset,
    location.endOffset - location.startOffset,
  );
  recorder.insertLeft(offset + location.startOffset, text);
}

function convertBooleanInputs(
  recorder: UpdateRecorder,
  template: string,
  offset: number,
  element: ElementWithLocation,
): void {
  for (const name of BOOLEAN_INPUTS) {
    const value = getAttributeValue(element, name);
    const location = element.sourceCodeLocation.attrs?.[name.toLowerCase()];

    if (value === '') {
      // Along with the whitespace before it.
      const start = template.slice(0, location.startOffset).trimEnd().length;

      recorder.remove(offset + start, location.endOffset - start);
    } else if (value?.trim() === 'false') {
      replaceAttribute(recorder, offset, location, name);
    }
  }
}

// parse5 lowercases attribute names.
function getAttributeValue(
  element: ElementWithLocation,
  name: string,
): string | undefined {
  return element.attrs.find((attr) => attr.name === name.toLowerCase())?.value;
}

function setLanguageType(
  recorder: UpdateRecorder,
  offset: number,
  element: ElementWithLocation,
  languageType: string,
  quote: string,
): void {
  const attribute = `languageType=${quote}${languageType}${quote}`;
  const location = element.sourceCodeLocation.attrs?.['languagetype'];

  if (location === undefined) {
    recorder.insertLeft(
      offset + element.sourceCodeLocation.startTag.startOffset + TAG.length + 1,
      ` ${attribute}`,
    );
  } else if (getAttributeValue(element, 'languageType') !== languageType) {
    replaceAttribute(recorder, offset, location, attribute);
  }
}

/**
 * Sets the code block's `languageType`, which `SkyCodeBlock` requires, to one
 * of its languages. Returns a warning for a value it can't convert as it was.
 */
function convertLanguageType(
  recorder: UpdateRecorder,
  offset: number,
  element: ElementWithLocation,
  where: string,
  quote: string,
): string | undefined {
  const value = getAttributeValue(element, 'languageType')?.trim() ?? '';

  if (
    getAttributeValue(element, '[languageType]') !== undefined ||
    value.includes('{{')
  ) {
    return `${where} binds "languageType", which this schematic can't convert. Make sure it's one of the languages that "${SKYUX_CLASS_NAME}" supports: ${LANGUAGE_TYPES.join(', ')}.`;
  }

  const key = value.toLowerCase();
  const languageType = LANGUAGE_TYPES.includes(key)
    ? key
    : LANGUAGE_TYPE_ALIASES.get(key);

  setLanguageType(
    recorder,
    offset,
    element,
    languageType ?? FALLBACK_LANGUAGE,
    quote,
  );

  if (languageType) {
    return undefined;
  }

  // Stache read a missing value as its default.
  return key === '' || key === 'undefined'
    ? `${where} has no "languageType", which "${SKYUX_CLASS_NAME}" requires, so it was set to "${FALLBACK_LANGUAGE}". Set it to the code's language to highlight it.`
    : `${where} sets "languageType" to "${value}", which "${SKYUX_CLASS_NAME}" doesn't support, so it was set to "${FALLBACK_LANGUAGE}". Set it to the closest supported language: ${LANGUAGE_TYPES.join(', ')}.`;
}

function addMarginClass(
  recorder: UpdateRecorder,
  template: string,
  offset: number,
  element: ElementWithLocation,
  quote: string,
): void {
  const value = getAttributeValue(element, 'class');

  if (value === undefined) {
    // Inserted at the same place as a missing `languageType`, after it.
    recorder.insertLeft(
      offset + element.sourceCodeLocation.startTag.startOffset + TAG.length + 1,
      ` class=${quote}${MARGIN_CLASS}${quote}`,
    );
    return;
  }

  if (value.split(/\s+/).includes(MARGIN_CLASS)) {
    return;
  }

  const location = element.sourceCodeLocation.attrs['class'];
  const end = offset + location.endOffset;

  if (value === '') {
    replaceAttribute(
      recorder,
      offset,
      location,
      `class=${quote}${MARGIN_CLASS}${quote}`,
    );
    return;
  }

  // The value is kept as written, since parse5 decodes it, and it may hold an
  // interpolation with the other kind of quote or an encoded quote.
  const closingQuote = template[location.endOffset - 1];

  if (closingQuote === '"' || closingQuote === "'") {
    recorder.insertLeft(end - 1, ` ${MARGIN_CLASS}`);
  } else {
    const valueStart = template.indexOf('=', location.startOffset) + 1 + offset;

    recorder.insertLeft(valueStart, quote);
    recorder.insertLeft(end, ` ${MARGIN_CLASS}${quote}`);
  }
}

/**
 * Converts each `<sky-code-block>` in the template for `SkyCodeBlock`. Returns
 * warnings for values it can't convert as they were.
 */
function convertCodeBlocks(
  recorder: UpdateRecorder,
  content: string,
  template: string,
  offset: number,
  filePath: string,
): string[] {
  // An inline template in a double-quoted string can't contain double quotes.
  const quote = content[offset - 1] === '"' ? "'" : '"';
  const warnings: string[] = [];

  for (const element of getElementsByTagName(TAG, parseTemplate(template))) {
    const line = content
      .slice(0, offset + element.sourceCodeLocation.startTag.startOffset)
      .split('\n').length;

    convertBooleanInputs(recorder, template, offset, element);

    const warning = convertLanguageType(
      recorder,
      offset,
      element,
      `"${filePath}:${line}"`,
      quote,
    );

    addMarginClass(recorder, template, offset, element, quote);

    if (warning) {
      warnings.push(warning);
    }
  }

  return warnings;
}

function convertTemplates(
  tree: Tree,
  filePath: string,
  context: SchematicContext,
): void {
  const content = tree.readText(filePath);
  const recorder = tree.beginUpdate(filePath);
  const templates = filePath.endsWith('.html')
    ? [{ start: 0, end: content.length }]
    : getInlineTemplates(parseSourceFile(tree, filePath));

  for (const { start, end } of templates) {
    const template = content.slice(start, end);

    // Edits are made to the raw source, so an escape sequence in an inline
    // template would end up inside them.
    if (filePath.endsWith('.ts') && template.includes('\\')) {
      context.logger.warn(
        `"${filePath}" has an inline template with an escape sequence, which this schematic can't convert. Update its "<${TAG}>" elements for "${SKYUX_CLASS_NAME}" manually.`,
      );
      continue;
    }

    for (const warning of convertCodeBlocks(
      recorder,
      content,
      template,
      start,
      filePath,
    )) {
      context.logger.warn(warning);
    }
  }

  tree.commitUpdate(recorder);
}

/**
 * Replaces Stache's `SkyCodeBlockModule` with SKY UX's standalone
 * `SkyCodeBlock`, which uses the same `sky-code-block` selector. Each
 * `<sky-code-block>` in the project's templates gets a supported
 * `languageType` and keeps Stache's reading of its boolean inputs.
 */
export function convertStacheCodeBlockToCodeBlock(projectPath: string): Rule {
  return async (tree, context) => {
    const templateFiles: string[] = [];
    const filesToConvert: string[] = [];
    const unconvertibleFiles: string[] = [];
    const skyuxFiles: string[] = [];

    visitProjectFiles(tree, projectPath, (filePath) => {
      if (!isTypescriptFile(filePath) && !filePath.endsWith('.html')) {
        return;
      }

      const content = tree.readText(filePath);

      if (content.includes(`<${TAG}`)) {
        templateFiles.push(filePath);
      }

      // A wildcard re-export doesn't name `SkyCodeBlockModule`, so look for
      // the package.
      if (
        filePath.endsWith('.html') ||
        (!content.includes(STACHE_PACKAGE) && !content.includes(SKYUX_PACKAGE))
      ) {
        return;
      }

      const source = parseSourceFile(tree, filePath);

      if (usesSkyCodeBlock(source)) {
        skyuxFiles.push(filePath);
      }

      if (hasUnconvertibleUsage(source, STACHE_PACKAGE, [STACHE_CLASS_NAME])) {
        unconvertibleFiles.push(filePath);
      } else if (
        isImportedFromPackage(source, STACHE_CLASS_NAME, STACHE_PACKAGE)
      ) {
        filesToConvert.push(filePath);
      }
    });

    // Every `<sky-code-block>` in the project is converted, and Stache reads
    // the converted boolean inputs differently, so a code block whose module
    // this schematic can't convert would change.
    for (const filePath of unconvertibleFiles) {
      logOnce(
        context,
        'warn',
        `"${filePath}" uses "${STACHE_CLASS_NAME}" from "${STACHE_PACKAGE}" through an alias, a namespace import or a re-export, which this schematic does not convert, so no files were changed. Import it by name instead, then run this schematic again.`,
      );
    }

    if (unconvertibleFiles.length > 0 || filesToConvert.length === 0) {
      return;
    }

    // `SkyCodeBlock` reads a bare boolean attribute as true, so converting its
    // code blocks as Stache's would change them, and the two can't be told
    // apart in a template.
    for (const filePath of skyuxFiles) {
      logOnce(
        context,
        'warn',
        `"${filePath}" already uses "${SKYUX_CLASS_NAME}" from "${SKYUX_PACKAGE}", and this schematic can't tell its code blocks from Stache's, so no files were changed. Convert the remaining Stache code blocks manually.`,
      );
    }

    if (skyuxFiles.length > 0) {
      return;
    }

    // Decided before anything is rewritten, so every file is judged by the
    // project's original templates.
    const filesUsingCodeBlock = filesToConvert.filter((filePath) =>
      isModuleUsedByFile(tree, filePath, [STACHE_CLASS_NAME], [TAG]),
    );

    for (const filePath of filesToConvert) {
      if (filesUsingCodeBlock.includes(filePath)) {
        swapModuleForStandalone(
          tree,
          filePath,
          { className: STACHE_CLASS_NAME, packageName: STACHE_PACKAGE },
          { className: SKYUX_CLASS_NAME, packageName: SKYUX_PACKAGE },
        );
      } else {
        const source = parseSourceFile(tree, filePath);
        const recorder = tree.beginUpdate(filePath);
        removeClassReference(
          recorder,
          source,
          STACHE_CLASS_NAME,
          STACHE_PACKAGE,
        );
        tree.commitUpdate(recorder);
      }
    }

    // Each `<sky-code-block>` in the project gets its component from somewhere
    // this schematic doesn't convert, so the templates stay as they are.
    if (filesUsingCodeBlock.length === 0) {
      // Removing unused modules may leave nothing importing Stache, and
      // nothing needs `@skyux/code`.
      await removeUnusedPackageDependency(tree, projectPath, STACHE_PACKAGE);
      return;
    }

    for (const filePath of templateFiles) {
      convertTemplates(tree, filePath, context);
    }

    // `SkyCodeModule` comes from the same package, so it stays installed while
    // anything still imports it.
    return await swapPackageDependency(
      tree,
      projectPath,
      STACHE_PACKAGE,
      SKYUX_PACKAGE,
    );
  };
}
