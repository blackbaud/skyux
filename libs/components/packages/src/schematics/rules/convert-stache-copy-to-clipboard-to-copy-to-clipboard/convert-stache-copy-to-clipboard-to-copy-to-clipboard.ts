// cspell:ignore buttontext buttonclickedtext arialabel arialabelledby buttontype copytarget copytargetdescriptor
import {
  Rule,
  SchematicContext,
  Tree,
  UpdateRecorder,
  chain,
  noop,
} from '@angular-devkit/schematics';

import {
  ensurePeersInstalled,
  isPackageListed,
  removeUnusedPackageDependency,
  swapPackageDependency,
} from '../../utility/dependencies';
import { logOnce } from '../../utility/log-once';
import {
  ElementWithLocation,
  addTodoComment,
  forEachTemplate,
  getElementsByTagName,
  parseTemplate,
  removeAttribute,
} from '../../utility/template';
import { findClassImports } from '../../utility/typescript/find-class-imports';
import { isModuleUsedByFile } from '../../utility/typescript/is-module-used-by-file';
import {
  getInlineTemplates,
  isImportedFromPackage,
  parseSourceFile,
} from '../../utility/typescript/ng-ast';
import { removeClassReference } from '../../utility/typescript/remove-class-reference';
import { swapModuleForStandalone } from '../../utility/typescript/swap-module-for-standalone';
import { visitProjectFiles } from '../../utility/visit-project-files';

const STACHE_PACKAGE = '@blackbaud/skyux-lib-clipboard';
const STACHE_CLASS_NAME = 'SkyClipboardModule';
const STACHE_SERVICE_NAME = 'SkyCopyToClipboardService';
// Stache's code block peers on Stache's clipboard package.
const STACHE_CODE_BLOCK_PACKAGE = '@blackbaud/skyux-lib-code-block';
const SKYUX_PACKAGE = '@skyux/forms';
// The SKY UX packages that `@skyux/forms` needs, directly or through another
// peer, beyond those that Stache's package and its peers already need.
const SKYUX_PEERS = [
  '@skyux/config',
  '@skyux/help-inline',
  '@skyux/indicators',
  '@skyux/popovers',
  '@skyux/router',
];
const SKYUX_CLASS_NAME = 'SkyCopyToClipboard';
const TAG = 'sky-copy-to-clipboard';
const PLACEHOLDER_DESCRIPTOR = 'text';
const TODO_PREFIX = 'TODO: copy-to-clipboard-migration:';

// "Copy {descriptor}" or "Copy {descriptor} to clipboard", but not the default
// "Copy to clipboard". A descriptor with characters that could be markup, an
// interpolation, a quote, an escape or a line break (which would end a quoted
// inline template) is left for the author.
const DESCRIPTOR_PATTERN =
  /^\s*copy\s+(?!to\s+(?:the\s+)?clipboard\s*$)([^"'`\\<>&{}\r\n]+?)(?:\s+to\s+(?:the\s+)?clipboard)?\s*$/i;

// parse5 lowercases attribute names.
function getAttributeValue(
  element: ElementWithLocation,
  name: string,
): string | undefined {
  return element.attrs.find((attr) => attr.name === name.toLowerCase())?.value;
}

function hasInput(element: ElementWithLocation, name: string): boolean {
  return (
    getAttributeValue(element, name) !== undefined ||
    getAttributeValue(element, `[${name}]`) !== undefined
  );
}

/**
 * The input's static text, or `undefined` if it's bound, interpolated or
 * missing.
 */
function getStaticText(
  element: ElementWithLocation,
  name: string,
): string | undefined {
  const value = getAttributeValue(element, name);

  return getAttributeValue(element, `[${name}]`) === undefined &&
    !value?.includes('{{')
    ? value
    : undefined;
}

function getDescriptor(
  element: ElementWithLocation,
  name: string,
): string | undefined {
  return DESCRIPTOR_PATTERN.exec(getStaticText(element, name) ?? '')?.[1];
}

/**
 * True if the input is set to anything but one of `defaults` (compared without
 * case or surrounding whitespace).
 */
function hasCustomText(
  element: ElementWithLocation,
  name: string,
  defaults: string[],
): boolean {
  const text = getStaticText(element, name);

  return (
    hasInput(element, name) &&
    (text === undefined || !defaults.includes(text.trim().toLowerCase()))
  );
}

/**
 * Sets `copyTargetDescriptor`, which `SkyCopyToClipboard` requires, from
 * Stache's `ariaLabel` or `buttonText` when one reads "Copy {descriptor}".
 * Otherwise it sets a placeholder with a TODO above the element.
 */
function addCopyTargetDescriptor(
  recorder: UpdateRecorder,
  content: string,
  offset: number,
  element: ElementWithLocation,
  where: string,
  quote: string,
  context: SchematicContext,
): void {
  if (hasInput(element, 'copyTargetDescriptor')) {
    return;
  }

  const descriptor =
    getDescriptor(element, 'ariaLabel') ??
    getDescriptor(element, 'buttonText') ??
    PLACEHOLDER_DESCRIPTOR;
  const attribute = `copyTargetDescriptor=${quote}${descriptor}${quote}`;

  recorder.insertLeft(
    offset + element.sourceCodeLocation.startTag.startOffset + TAG.length + 1,
    ` ${attribute}`,
  );

  if (descriptor === PLACEHOLDER_DESCRIPTOR) {
    const todo = `Replace ${attribute} with a short description of the copied content, such as ${quote}event link${quote}.`;

    addTodoComment(
      recorder,
      content,
      offset,
      element,
      `${TODO_PREFIX} ${todo}`,
    );
    context.logger.warn(`${where}: ${todo}`);
  }
}

function renameButtonType(
  recorder: UpdateRecorder,
  offset: number,
  element: ElementWithLocation,
): void {
  const attrs = element.sourceCodeLocation.attrs ?? {};

  for (const [attribute, nameOffset] of [
    ['buttontype', 0],
    ['[buttontype]', 1],
  ] as const) {
    const location = attrs[attribute];

    if (location) {
      recorder.remove(
        offset + location.startOffset + nameOffset,
        'buttonType'.length,
      );
      recorder.insertLeft(
        offset + location.startOffset + nameOffset,
        'buttonStyle',
      );
    }
  }
}

/**
 * Returns warnings for Stache inputs that `SkyCopyToClipboard` doesn't have
 * and whose values would be lost, then removes all of those inputs.
 */
function removeStacheInputs(
  recorder: UpdateRecorder,
  template: string,
  offset: number,
  element: ElementWithLocation,
  where: string,
): string[] {
  const warnings: string[] = [];

  if (hasCustomText(element, 'buttonText', ['', 'copy'])) {
    warnings.push(
      `${where} sets "buttonText", which was removed. "${SKYUX_CLASS_NAME}" always shows "Copy" in its default style.`,
    );
  }

  if (hasCustomText(element, 'buttonClickedText', ['', 'copied', 'copied!'])) {
    warnings.push(
      `${where} sets "buttonClickedText", which was removed. "${SKYUX_CLASS_NAME}" shows whether the copy succeeded in a popover.`,
    );
  }

  // An `ariaLabel` that reads "Copy {descriptor}" loses nothing.
  if (
    hasCustomText(element, 'ariaLabel', ['', 'copy to clipboard']) &&
    getDescriptor(element, 'ariaLabel') === undefined
  ) {
    warnings.push(
      `${where} sets "ariaLabel", which was removed. "${SKYUX_CLASS_NAME}" labels its button "Copy {copyTargetDescriptor} to clipboard", so describe the copied content in "copyTargetDescriptor" instead.`,
    );
  }

  if (hasInput(element, 'ariaLabelledBy')) {
    warnings.push(
      `${where} sets "ariaLabelledBy", which was removed. "${SKYUX_CLASS_NAME}" labels its button "Copy {copyTargetDescriptor} to clipboard", so describe the copied content in "copyTargetDescriptor" instead.`,
    );
  }

  if (hasInput(element, 'title')) {
    warnings.push(
      `${where} sets "title", which was removed because "${SKYUX_CLASS_NAME}" doesn't support it.`,
    );
  }

  for (const name of [
    'buttonText',
    'buttonClickedText',
    'ariaLabel',
    'ariaLabelledBy',
    'title',
  ]) {
    removeAttribute(recorder, template, offset, element, name);
    removeAttribute(recorder, template, offset, element, `[${name}]`);
  }

  return warnings;
}

/**
 * Converts each `<sky-copy-to-clipboard>` in the template, which starts at
 * `offset` in `content`, for `SkyCopyToClipboard`.
 */
function convertTemplate(
  recorder: UpdateRecorder,
  content: string,
  template: string,
  offset: number,
  filePath: string,
  context: SchematicContext,
): void {
  // An inline template in a double-quoted string can't contain double quotes.
  const quote = content[offset - 1] === '"' ? "'" : '"';

  for (const element of getElementsByTagName(TAG, parseTemplate(template))) {
    const line = content
      .slice(0, offset + element.sourceCodeLocation.startTag.startOffset)
      .split('\n').length;
    const where = `"${filePath}:${line}"`;

    if (!hasInput(element, 'copyTarget')) {
      context.logger.warn(
        `${where} has no "copyTarget", which "${SKYUX_CLASS_NAME}" requires. Bind it to the element that contains the content to copy.`,
      );
    }

    renameButtonType(recorder, offset, element);

    addCopyTargetDescriptor(
      recorder,
      content,
      offset,
      element,
      where,
      quote,
      context,
    );

    for (const warning of removeStacheInputs(
      recorder,
      template,
      offset,
      element,
      where,
    )) {
      context.logger.warn(warning);
    }
  }
}

function convertTemplates(
  tree: Tree,
  templateFiles: string[],
  context: SchematicContext,
): void {
  for (const filePath of templateFiles) {
    const content = tree.readText(filePath);
    const recorder = tree.beginUpdate(filePath);

    forEachTemplate(tree, filePath, (template, offset) =>
      convertTemplate(recorder, content, template, offset, filePath, context),
    );

    tree.commitUpdate(recorder);
  }
}

/**
 * Logs a warning for each file that keeps the project from being converted:
 * one that uses Stache's service or SKY UX's copy to clipboard, or one with a
 * copy to clipboard button in an inline template this schematic can't edit.
 * Returns whether there are any.
 */
function warnAboutBlockingFiles(
  tree: Tree,
  projectPath: string,
  filesToConvert: string[],
  templateFiles: string[],
  context: SchematicContext,
): boolean {
  // Inline templates are edited as raw source, so an escaped quote would end an
  // attribute value early. An element outside a plain string template, such as
  // in a constant or a parenthesized string, can't be found at all.
  const unreadableTemplateFiles = templateFiles.filter((filePath) => {
    if (filePath.endsWith('.html')) {
      return false;
    }

    const source = parseSourceFile(tree, filePath);
    const templates = getInlineTemplates(source).map(({ start, end }) =>
      source.text.slice(start, end),
    );
    const countTags = (text: string): number =>
      text.split(`<${TAG}`).length - 1;

    return (
      templates.some(
        (template) => template.includes('\\') && countTags(template) > 0,
      ) ||
      templates.reduce((total, template) => total + countTags(template), 0) <
        countTags(source.text)
    );
  });
  const serviceFiles = filesToConvert.filter((filePath) =>
    isImportedFromPackage(
      parseSourceFile(tree, filePath),
      STACHE_SERVICE_NAME,
      STACHE_PACKAGE,
    ),
  );
  // Through a named import, an alias, a namespace import or a re-export.
  const skyuxImports = findClassImports(tree, projectPath, SKYUX_PACKAGE, [
    SKYUX_CLASS_NAME,
  ]);
  const skyuxFiles = [
    ...skyuxImports.filesToConvert,
    ...skyuxImports.unconvertibleFiles,
  ];

  // The service is provided by `SkyClipboardModule`, which this schematic
  // removes.
  for (const filePath of serviceFiles) {
    logOnce(
      context,
      'warn',
      `"${filePath}" uses "${STACHE_SERVICE_NAME}" from "${STACHE_PACKAGE}", which has no SKY UX replacement, so no files were changed. Replace it, for example with "navigator.clipboard.writeText()", then run this schematic again.`,
    );
  }

  // The two can't be told apart in a template, and edits meant for Stache's
  // copy to clipboard buttons would change `SkyCopyToClipboard`'s.
  for (const filePath of skyuxFiles) {
    logOnce(
      context,
      'warn',
      `"${filePath}" already uses "${SKYUX_CLASS_NAME}" from "${SKYUX_PACKAGE}", and this schematic can't tell its copy to clipboard buttons from Stache's, so no files were changed. Convert the remaining Stache copy to clipboard buttons manually.`,
    );
  }

  for (const filePath of unreadableTemplateFiles) {
    logOnce(
      context,
      'warn',
      `"${filePath}" has a "<${TAG}>" element that isn't in a plain string template, or is in one with an escape sequence, which this schematic can't convert, so no files were changed. Move the element into a string literal "template" without escape sequences, or convert it manually, then run this schematic again.`,
    );
  }

  return (
    [...serviceFiles, ...skyuxFiles, ...unreadableTemplateFiles].length > 0
  );
}

/**
 * Replaces Stache's `SkyClipboardModule` with SKY UX's standalone
 * `SkyCopyToClipboard`, which uses the same `sky-copy-to-clipboard` selector.
 * Each `<sky-copy-to-clipboard>` in the project's templates gets the required
 * `copyTargetDescriptor`, `buttonStyle` in place of `buttonType`, and loses the
 * Stache inputs that `SkyCopyToClipboard` doesn't have.
 */
export function convertStacheCopyToClipboardToCopyToClipboard(
  projectPath: string,
): Rule {
  return async (tree, context) => {
    const templateFiles: string[] = [];

    visitProjectFiles(tree, projectPath, (filePath) => {
      if (
        /\.(ts|html)$/.test(filePath) &&
        !filePath.endsWith('.d.ts') &&
        tree.readText(filePath).includes(`<${TAG}`)
      ) {
        templateFiles.push(filePath);
      }
    });

    const { filesToConvert, unconvertibleFiles } = findClassImports(
      tree,
      projectPath,
      STACHE_PACKAGE,
      [STACHE_CLASS_NAME, STACHE_SERVICE_NAME],
    );

    // Every `<sky-copy-to-clipboard>` in the project is converted, so one
    // whose module this schematic can't convert would break.
    for (const filePath of unconvertibleFiles) {
      logOnce(
        context,
        'warn',
        `"${filePath}" uses "${STACHE_CLASS_NAME}" or "${STACHE_SERVICE_NAME}" from "${STACHE_PACKAGE}" through an alias, a namespace import or a re-export, which this schematic does not convert, so no files were changed. Import them by name instead, then run this schematic again.`,
      );
    }

    if (
      unconvertibleFiles.length > 0 ||
      filesToConvert.length === 0 ||
      warnAboutBlockingFiles(
        tree,
        projectPath,
        filesToConvert,
        templateFiles,
        context,
      )
    ) {
      return;
    }

    // Decided before anything is rewritten, so every file is judged by the
    // project's original templates.
    const filesUsingCopyToClipboard = filesToConvert.filter((filePath) =>
      isModuleUsedByFile(tree, filePath, [STACHE_CLASS_NAME], [TAG]),
    );

    for (const filePath of filesToConvert) {
      if (filesUsingCopyToClipboard.includes(filePath)) {
        swapModuleForStandalone(
          tree,
          filePath,
          { className: STACHE_CLASS_NAME, packageName: STACHE_PACKAGE },
          { className: SKYUX_CLASS_NAME, packageName: SKYUX_PACKAGE },
        );
      } else {
        const recorder = tree.beginUpdate(filePath);
        removeClassReference(
          recorder,
          parseSourceFile(tree, filePath),
          STACHE_CLASS_NAME,
          STACHE_PACKAGE,
        );
        tree.commitUpdate(recorder);
      }
    }

    const keepStachePackage = isPackageListed(
      tree,
      projectPath,
      STACHE_CODE_BLOCK_PACKAGE,
    );

    // Each `<sky-copy-to-clipboard>` in the project gets its component from
    // somewhere this schematic doesn't convert, so the templates stay as they
    // are.
    if (filesUsingCopyToClipboard.length === 0) {
      // Removing unused modules may leave nothing importing Stache, and
      // nothing needs `@skyux/forms`.
      if (!keepStachePackage) {
        await removeUnusedPackageDependency(tree, projectPath, STACHE_PACKAGE);
      }
      return;
    }

    convertTemplates(tree, templateFiles, context);

    return chain([
      (await swapPackageDependency(
        tree,
        projectPath,
        STACHE_PACKAGE,
        SKYUX_PACKAGE,
        keepStachePackage,
      )) ?? noop(),
      ensurePeersInstalled(SKYUX_PACKAGE, SKYUX_PEERS),
    ]);
  };
}
