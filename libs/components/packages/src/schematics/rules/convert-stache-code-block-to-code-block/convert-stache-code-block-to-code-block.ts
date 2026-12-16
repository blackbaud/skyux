// cspell:ignore asciidoc adoc gherkin jsonl languagetype mathml ngpreservewhitespaces notepad plsql pwsh ssml xml1
import { dirname, join, normalize } from '@angular-devkit/core';
import {
  Rule,
  SchematicContext,
  Tree,
  UpdateRecorder,
  chain,
  noop,
} from '@angular-devkit/schematics';
import { findNodes } from '@schematics/angular/utility/ast-utils';
import { getEOL } from '@schematics/angular/utility/eol';
import ts from 'typescript';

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
  replaceAttribute,
} from '../../utility/template';
import { findClassImports } from '../../utility/typescript/find-class-imports';
import { isModuleUsedByFile } from '../../utility/typescript/is-module-used-by-file';
import { parseSourceFile } from '../../utility/typescript/ng-ast';
import { removeClassReference } from '../../utility/typescript/remove-class-reference';
import { swapModuleForStandalone } from '../../utility/typescript/swap-module-for-standalone';
import { visitProjectFiles } from '../../utility/visit-project-files';

const STACHE_PACKAGE = '@blackbaud/skyux-lib-code-block';
const STACHE_CLASS_NAME = 'SkyCodeBlockModule';
// Stache's code block peers on Stache's clipboard package.
const STACHE_CLIPBOARD_PACKAGE = '@blackbaud/skyux-lib-clipboard';
const SKYUX_PACKAGE = '@skyux/code';
// The SKY UX packages that `@skyux/code` needs, directly or through another
// peer, beyond those that Stache's package and its peers already need.
const SKYUX_PEERS = [
  '@skyux/config',
  '@skyux/forms',
  '@skyux/help-inline',
  '@skyux/indicators',
  '@skyux/popovers',
  '@skyux/router',
];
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

// Stache's boolean inputs and their `SkyCodeBlock` names. Stache's had no
// boolean transform, so a bare attribute was `''` (false) and `"false"` was
// true. `SkyCodeBlock` reads both the other way. Stache's `hideHeader` is
// removed instead, since `SkyCodeBlock` always shows its header.
const BOOLEAN_INPUTS = [['hideCopyToClipboard', 'copyButtonHidden']];
const PLACEHOLDER_LABEL = 'Code';
const TODO_PREFIX = 'TODO: code-block-migration:';

/**
 * Renames a Stache boolean input, keeping how Stache read its static value.
 */
function renameBooleanInput(
  recorder: UpdateRecorder,
  template: string,
  offset: number,
  element: ElementWithLocation,
  [stacheName, name]: string[],
): void {
  const attrs = element.sourceCodeLocation.attrs ?? {};
  const value = getAttributeValue(element, stacheName);
  const location = attrs[stacheName.toLowerCase()];
  const binding = attrs[`[${stacheName.toLowerCase()}]`];

  if (value === '') {
    removeAttribute(recorder, template, offset, element, stacheName);
  } else if (value?.trim() === 'false') {
    replaceAttribute(recorder, offset, element, stacheName, name);
  } else if (location) {
    // Other values and bindings read the same way, so only the name changes.
    recorder.remove(offset + location.startOffset, stacheName.length);
    recorder.insertLeft(offset + location.startOffset, name);
  }

  if (binding) {
    recorder.remove(offset + binding.startOffset + 1, stacheName.length);
    recorder.insertLeft(offset + binding.startOffset + 1, name);
  }
}

/**
 * Renames Stache's boolean inputs, keeping how Stache read them. Returns
 * warnings for interpolated values and bound text, which it leaves alone.
 */
function convertBooleanInputs(
  recorder: UpdateRecorder,
  template: string,
  offset: number,
  element: ElementWithLocation,
  where: string,
): string[] {
  const warnings: string[] = [];

  for (const [stacheName, name] of BOOLEAN_INPUTS) {
    // A single string literal, such as `'false'` or `('false')`.
    const isBoundText = /^[\s(]*(['"])[^'"]*\1[\s)]*$/.test(
      getAttributeValue(element, `[${stacheName}]`) ?? '',
    );

    // Stache read any text as true, even "false", so renaming an interpolated
    // value or bound text would change it.
    if (getAttributeValue(element, stacheName)?.includes('{{') || isBoundText) {
      warnings.push(
        `${where} sets "${stacheName}" to text, which Stache read as true even when it was "false". Replace it with a "[${name}]" binding to a boolean.`,
      );
    } else {
      renameBooleanInput(recorder, template, offset, element, [
        stacheName,
        name,
      ]);
    }
  }

  return warnings;
}

/**
 * Renames Stache's `fileName` to `labelText`, which `SkyCodeBlock` requires.
 * A code block without a file name gets a placeholder label and a TODO to
 * replace it.
 */
function convertFileName(
  recorder: UpdateRecorder,
  content: string,
  offset: number,
  element: ElementWithLocation,
  quote: string,
): void {
  const attrs = element.sourceCodeLocation.attrs ?? {};
  const location = attrs['filename'];
  const binding = attrs['[filename]'];

  if (binding) {
    recorder.remove(offset + binding.startOffset + 1, 'fileName'.length);
    recorder.insertLeft(offset + binding.startOffset + 1, 'labelText');
    return;
  }

  if (location && getAttributeValue(element, 'fileName')?.trim()) {
    recorder.remove(offset + location.startOffset, 'fileName'.length);
    recorder.insertLeft(offset + location.startOffset, 'labelText');
    return;
  }

  const placeholder = `labelText=${quote}${PLACEHOLDER_LABEL}${quote}`;

  if (location) {
    replaceAttribute(recorder, offset, element, 'fileName', placeholder);
  } else {
    // Inserted at the same place as a missing `languageType` and class, after
    // them.
    recorder.insertLeft(
      offset + element.sourceCodeLocation.startTag.startOffset + TAG.length + 1,
      ` ${placeholder}`,
    );
  }

  addTodoComment(
    recorder,
    content,
    offset,
    element,
    `${TODO_PREFIX} Replace ${placeholder} with a label that describes the code, such as its file name.`,
  );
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
  const value = getAttributeValue(element, 'languageType');

  if (value === undefined) {
    recorder.insertLeft(
      offset + element.sourceCodeLocation.startTag.startOffset + TAG.length + 1,
      ` ${attribute}`,
    );
  } else if (value !== languageType) {
    replaceAttribute(recorder, offset, element, 'languageType', attribute);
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
      element,
      'class',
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

function getText(nodes: ElementWithLocation['childNodes']): string | undefined {
  return nodes.every((node) => node.nodeName === '#text')
    ? nodes.map((node) => (node as { value: string }).value).join('')
    : undefined;
}

/**
 * The text Stache displayed, since parse5 decodes entities, or `undefined` for
 * content with elements. Text in a single `<pre>`, which authors used to keep
 * whitespace, counts as the content's text.
 */
function getCodeText(element: ElementWithLocation): string | undefined {
  const nodes = element.childNodes.filter(
    (node) =>
      node.nodeName !== '#text' ||
      (node as { value: string }).value.trim() !== '',
  );
  const [pre] = nodes;

  return nodes.length === 1 && pre.nodeName === 'pre'
    ? getText((pre as ElementWithLocation).childNodes)
    : getText(element.childNodes);
}

/**
 * Binds `code` to a new property holding the content, as `SkyCodeBlock`
 * requires `code` and ignores content. Returns a warning for content it can't
 * move, leaving the content in place.
 */
function bindContentToCode(
  recorder: UpdateRecorder,
  offset: number,
  element: ElementWithLocation,
  contentText: string,
  where: string,
  quote: string,
  addProperty: ((code: string) => string) | undefined,
): string | undefined {
  const nameEnd =
    offset + element.sourceCodeLocation.startTag.startOffset + TAG.length + 1;

  const hasEmptyCode = getAttributeValue(element, 'code') !== undefined;

  if (contentText.trim() === '') {
    if (!hasEmptyCode) {
      recorder.insertLeft(nameEnd, ` code=${quote}${quote}`);
    }

    return `${where} has no code, which "${SKYUX_CLASS_NAME}" requires, so "code" was set to "". Set its code or remove it.`;
  }

  // An interpolation of only a string literal, such as `{{ '{' }}` (how
  // authors escape `{`), always rendered that text, so it's moved as text.
  // It's left out of the binding check, since the text it renders can itself
  // be `{{`. A literal with a backslash isn't matched, since Angular decodes
  // its escapes.
  const literalInterpolation = /\{\{\s*(['"])([^'"\\]*)\1\s*\}\}/g;
  const code = getCodeText(element);

  // Stache read the rendered text, so bindings and elements can't be moved.
  if (
    contentText.replace(literalInterpolation, '').includes('{{') ||
    code === undefined
  ) {
    return `${where} has content with bindings or elements, which this schematic can't move to the "code" input that "${SKYUX_CLASS_NAME}" requires. Move the code to a property and bind it to "code" manually.`;
  }

  if (!addProperty) {
    return `${where} has content to move to the "code" input that "${SKYUX_CLASS_NAME}" requires, but no single component uses this template. Move the code to a property and bind it to "code" manually.`;
  }

  const binding = `[code]=${quote}${addProperty(code.replace(literalInterpolation, '$2'))}${quote}`;

  if (hasEmptyCode) {
    replaceAttribute(recorder, offset, element, 'code', binding);
  } else {
    recorder.insertLeft(nameEnd, ` ${binding}`);
  }

  return undefined;
}

/**
 * Moves content, which Stache displayed when `code` wasn't set, to a property
 * of the template's component, and removes content that `code` took
 * precedence over. Returns a warning for content it can't move.
 */
function convertContent(
  recorder: UpdateRecorder,
  template: string,
  offset: number,
  element: ElementWithLocation,
  where: string,
  quote: string,
  addProperty: ((code: string) => string) | undefined,
): string | undefined {
  const { startTag, endTag } = element.sourceCodeLocation;
  // A self-closing tag has no content, though parse5 nests what follows it.
  const contentText =
    endTag && !template.slice(0, startTag.endOffset).endsWith('/>')
      ? template.slice(startTag.endOffset, endTag.startOffset)
      : '';
  const isCodeBound =
    getAttributeValue(element, '[code]') !== undefined ||
    !!getAttributeValue(element, 'code')?.includes('{{');

  // Stache showed the content whenever `code` was empty, which a bound value
  // might be, so the author decides whether it's still needed.
  if (isCodeBound && contentText.trim() !== '') {
    return `${where} binds "code" and has content, which Stache showed when "code" was empty. "${SKYUX_CLASS_NAME}" ignores content, so move it into the bound value if it's still needed, then remove it.`;
  }

  // An empty static `code` also fell back to the content.
  if (!isCodeBound && !getAttributeValue(element, 'code')) {
    const warning = bindContentToCode(
      recorder,
      offset,
      element,
      contentText,
      where,
      quote,
      addProperty,
    );

    if (warning) {
      return warning;
    }
  }

  recorder.remove(offset + startTag.endOffset, contentText.length);

  removeAttribute(recorder, template, offset, element, 'ngPreserveWhitespaces');

  return undefined;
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
  addProperty: ((code: string) => string) | undefined,
): string[] {
  // An inline template in a double-quoted string can't contain double quotes.
  const quote = content[offset - 1] === '"' ? "'" : '"';
  const warnings: (string | undefined)[] = [];

  for (const element of getElementsByTagName(TAG, parseTemplate(template))) {
    const line = content
      .slice(0, offset + element.sourceCodeLocation.startTag.startOffset)
      .split('\n').length;
    const where = `"${filePath}:${line}"`;

    warnings.push(
      ...convertBooleanInputs(recorder, template, offset, element, where),
      convertLanguageType(recorder, offset, element, where, quote),
    );
    removeAttribute(recorder, template, offset, element, 'hideHeader');
    removeAttribute(recorder, template, offset, element, '[hideHeader]');
    addMarginClass(recorder, template, offset, element, quote);
    convertFileName(recorder, content, offset, element, quote);
    warnings.push(
      convertContent(
        recorder,
        template,
        offset,
        element,
        where,
        quote,
        addProperty,
      ),
    );
  }

  return warnings.filter((warning): warning is string => !!warning);
}

/**
 * Returns a function that names a new code property on the class and records
 * its code. It skips names the class already has, including constructor
 * parameter properties, and names the template uses, which a template
 * variable such as a `@for` item would shadow.
 */
function createPropertyAdder(
  owner: ts.ClassDeclaration,
  template: string,
  properties: string[],
): (code: string) => string {
  const names = new Set(
    owner.members.flatMap((member) =>
      ts.isConstructorDeclaration(member)
        ? member.parameters.map((parameter) => parameter.name.getText())
        : // A quoted or escaped name such as `'codeBlock'` is still `codeBlock`.
          [
            member.name && 'text' in member.name
              ? member.name.text
              : member.name?.getText(),
          ],
    ),
  );
  const isTaken = (name: string): boolean =>
    names.has(name) || new RegExp(`\\b${name}\\b`).test(template);
  const eol = getEOL(owner.getSourceFile().text);

  return (code) => {
    let name = 'codeBlock';

    for (let index = 2; isTaken(name); index++) {
      name = `codeBlock${index}`;
    }

    names.add(name);
    // parse5 normalizes the code's line breaks to `\n`, and TypeScript reads
    // either kind in a template literal as `\n`.
    const literal = code
      .replace(/[\\`]|\$\{/g, (match) => `\\${match}`)
      .replace(/\n/g, eol);

    properties.push(
      `${eol}  protected readonly ${name} = \`${literal}\`;${eol}`,
    );

    return name;
  };
}

/**
 * The component class whose decorator sets this `templateUrl` property.
 */
function getTemplateUrlOwner(
  property: ts.PropertyAssignment,
): ts.ClassDeclaration | undefined {
  // Property → metadata object → decorator call → decorator → class.
  const owner = property.parent.parent.parent?.parent;

  return property.name.getText() === 'templateUrl' &&
    owner &&
    ts.isClassDeclaration(owner)
    ? owner
    : undefined;
}

/**
 * Maps each external template to the components that use it as their
 * `templateUrl`.
 */
function getTemplateOwners(
  tree: Tree,
  projectPath: string,
): Map<string, { filePath: string; className?: string }[]> {
  const owners = new Map<string, { filePath: string; className?: string }[]>();

  visitProjectFiles(tree, projectPath, (filePath) => {
    if (
      !filePath.endsWith('.ts') ||
      filePath.endsWith('.d.ts') ||
      !tree.readText(filePath).includes('templateUrl')
    ) {
      return;
    }

    for (const property of findNodes(
      parseSourceFile(tree, filePath),
      ts.isPropertyAssignment,
    )) {
      const owner = getTemplateUrlOwner(property);

      if (owner && ts.isStringLiteralLike(property.initializer)) {
        const templatePath = join(
          dirname(normalize(filePath)),
          property.initializer.text,
        );

        owners.set(templatePath, [
          ...(owners.get(templatePath) ?? []),
          { filePath, className: owner.name?.text },
        ]);
      }
    }
  });

  return owners;
}

/**
 * Converts the code blocks in one template, logging warnings. Returns the code
 * properties to add to `owner`, the template's component.
 */
function convertTemplate(
  recorder: UpdateRecorder,
  content: string,
  { start, end }: { start: number; end: number },
  filePath: string,
  owner: ts.ClassDeclaration | undefined,
  context: SchematicContext,
): string {
  const properties: string[] = [];
  const template = content.slice(start, end);

  for (const warning of convertCodeBlocks(
    recorder,
    content,
    template,
    start,
    filePath,
    owner && createPropertyAdder(owner, template, properties),
  )) {
    context.logger.warn(warning);
  }

  return properties.join('');
}

function convertInlineTemplates(
  tree: Tree,
  filePath: string,
  context: SchematicContext,
): void {
  const source = parseSourceFile(tree, filePath);
  const recorder = tree.beginUpdate(filePath);

  forEachTemplate(
    tree,
    filePath,
    (template, offset) => {
      // Edits are made to the raw source, so an escape sequence in an inline
      // template would end up inside them.
      if (template.includes('\\')) {
        context.logger.warn(
          `"${filePath}" has an inline template with an escape sequence, which this schematic can't convert. Update its "<${TAG}>" elements for "${SKYUX_CLASS_NAME}" manually.`,
        );
        return;
      }

      const owner = findNodes(source, ts.isClassDeclaration).find(
        (node) => node.pos <= offset && offset < node.end,
      );
      const properties = convertTemplate(
        recorder,
        source.text,
        { start: offset, end: offset + template.length },
        filePath,
        owner,
        context,
      );

      if (owner && properties) {
        recorder.insertLeft(owner.members.pos, properties);
      }
    },
    source,
  );

  tree.commitUpdate(recorder);
}

function convertExternalTemplate(
  tree: Tree,
  filePath: string,
  context: SchematicContext,
  owners: { filePath: string; className?: string }[],
): void {
  const content = tree.readText(filePath);
  const recorder = tree.beginUpdate(filePath);
  // Content is only moved for a template that exactly one component uses.
  const [ownerFile] = owners.length === 1 ? owners : [];
  const owner =
    ownerFile &&
    findNodes(
      parseSourceFile(tree, ownerFile.filePath),
      ts.isClassDeclaration,
    ).find((node) => node.name?.text === ownerFile.className);
  const properties = convertTemplate(
    recorder,
    content,
    { start: 0, end: content.length },
    filePath,
    owner,
    context,
  );

  tree.commitUpdate(recorder);

  if (owner && properties) {
    const ownerRecorder = tree.beginUpdate(ownerFile.filePath);
    ownerRecorder.insertLeft(owner.members.pos, properties);
    tree.commitUpdate(ownerRecorder);
  }
}

function convertTemplates(
  tree: Tree,
  projectPath: string,
  templateFiles: string[],
  context: SchematicContext,
): void {
  const templateOwners = getTemplateOwners(tree, projectPath);

  for (const filePath of templateFiles) {
    if (filePath.endsWith('.html')) {
      convertExternalTemplate(
        tree,
        filePath,
        context,
        templateOwners.get(filePath) ?? [],
      );
    } else {
      convertInlineTemplates(tree, filePath, context);
    }
  }
}

/**
 * Removes Stache's clipboard package once nothing lists Stache's code block
 * package, which peers on it, and nothing imports it. The copy to clipboard
 * converter keeps it while the code block package is listed, so this removes
 * it whichever converter runs first.
 */
async function removeUnusedStacheClipboardPackage(
  tree: Tree,
  projectPath: string,
): Promise<void> {
  if (!isPackageListed(tree, projectPath, STACHE_PACKAGE)) {
    await removeUnusedPackageDependency(
      tree,
      projectPath,
      STACHE_CLIPBOARD_PACKAGE,
    );
  }
}

/**
 * Replaces Stache's `SkyCodeBlockModule` with SKY UX's standalone
 * `SkyCodeBlock`, which uses the same `sky-code-block` selector. Each
 * `<sky-code-block>` in the project's templates gets a supported
 * `languageType` and `labelText`, keeps Stache's reading of its boolean
 * inputs, and loses `hideHeader`, since the header always shows.
 */
export function convertStacheCodeBlockToCodeBlock(projectPath: string): Rule {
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
      [STACHE_CLASS_NAME],
    );
    // Through a named import, an alias, a namespace import or a re-export.
    const skyuxImports = findClassImports(tree, projectPath, SKYUX_PACKAGE, [
      SKYUX_CLASS_NAME,
    ]);
    const skyuxFiles = [
      ...skyuxImports.filesToConvert,
      ...skyuxImports.unconvertibleFiles,
    ];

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

    // The two can't be told apart in a template, and edits meant for
    // Stache's code blocks, such as the margin class, would change
    // `SkyCodeBlock`'s.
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
      await removeUnusedStacheClipboardPackage(tree, projectPath);
      return;
    }

    convertTemplates(tree, projectPath, templateFiles, context);

    // `SkyCodeModule` comes from the same package, so it stays installed while
    // anything still imports it.
    const addSkyuxPackage = await swapPackageDependency(
      tree,
      projectPath,
      STACHE_PACKAGE,
      SKYUX_PACKAGE,
    );
    await removeUnusedStacheClipboardPackage(tree, projectPath);

    return chain([
      addSkyuxPackage ?? noop(),
      ensurePeersInstalled(SKYUX_PACKAGE, SKYUX_PEERS),
    ]);
  };
}
