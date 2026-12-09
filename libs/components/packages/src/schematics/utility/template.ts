import { Tree, UpdateRecorder } from '@angular-devkit/schematics';
import { getEOL } from '@schematics/angular/utility/eol';

import type { DefaultTreeAdapterTypes, Token } from 'parse5';
import { parseFragment } from 'parse5';
import ts from 'typescript';

import { getInlineTemplates, parseSourceFile } from './typescript/ng-ast';

export type ElementWithLocation = DefaultTreeAdapterTypes.Element & {
  sourceCodeLocation: Required<Token.ElementLocation>;
};
export type ParentNode = DefaultTreeAdapterTypes.ParentNode & {
  sourceCodeLocation: Required<Token.ElementLocation>;
};
export type SwapTagCallback<T extends string> = (
  position: 'open' | 'close',
  tag: T,
  node: ElementWithLocation,
  content: string,
) => string;
export type SwapAttributeCallback<T extends string, U extends string> = (
  oldAttribute: T,
  newAttribute: U,
  node: ElementWithLocation,
  content: string,
) => string | null;

function isElement(node: unknown): node is ElementWithLocation {
  return !!node && typeof node === 'object' && 'tagName' in node;
}

export function isParentNode(node: unknown): node is ParentNode {
  return !!node && typeof node === 'object' && 'childNodes' in node;
}

export function hasAncestorTag(
  node: ElementWithLocation,
  tagName: string,
): boolean {
  const lowerTagName = tagName.toLowerCase();
  let current = node.parentNode;
  while (isElement(current)) {
    if (current.tagName.toLowerCase() === lowerTagName) {
      return true;
    }
    current = current.parentNode;
  }
  return false;
}

export function getElementsByTagName(
  tagName: string,
  node: Element | ParentNode,
): ElementWithLocation[] {
  const elements: ElementWithLocation[] = [];
  const nodeQueue: (Element | ParentNode)[] = [node];

  while (nodeQueue.length) {
    const currentNode = nodeQueue.shift();
    if (
      isElement(currentNode) &&
      currentNode.tagName.toLowerCase() === tagName.toLowerCase()
    ) {
      elements.push(currentNode);
    }
    if (isParentNode(currentNode)) {
      nodeQueue.push(
        ...currentNode.childNodes.filter(
          (node: any): node is ElementWithLocation => isElement(node),
        ),
      );
    }
  }

  return elements;
}

export function parseTemplate(template: string): ParentNode {
  const document = parseFragment(template, {
    sourceCodeLocationInfo: true,
  });
  if (isParentNode(document)) {
    return document;
  }
  return parseFragment('', {
    sourceCodeLocationInfo: true,
  }) as ParentNode;
}

/**
 * Calls `callback` with each template in the file. An `.html` file is one
 * template at offset 0. Any other file is TypeScript, and each inline template
 * is passed with its offset in the file and the quote character that delimits
 * it. A caller that has already parsed the file passes `source` so it isn't
 * parsed again.
 */
export function forEachTemplate(
  tree: Tree,
  filePath: string,
  callback: (template: string, offset: number, quote: string) => void,
  source?: ts.SourceFile,
): void {
  if (filePath.endsWith('.html')) {
    callback(tree.readText(filePath), 0, '');
    return;
  }

  const sourceFile = source ?? parseSourceFile(tree, filePath);
  const content = sourceFile.text;

  for (const { start, end } of getInlineTemplates(sourceFile)) {
    callback(content.slice(start, end), start, content[start - 1]);
  }
}

export function swapTags<T extends string>(
  content: string,
  recorder: UpdateRecorder,
  offset: number,
  oldTags: T[],
  callback: SwapTagCallback<T>,
  ...node: (ElementWithLocation | ParentNode)[]
): void {
  const nodeQueue = [...node];
  while (nodeQueue.length) {
    const currentNode = nodeQueue.shift();
    if (isElement(currentNode)) {
      const tagName = currentNode.tagName.toLowerCase() as T;
      if (oldTags.includes(tagName)) {
        if (typeof currentNode.sourceCodeLocation?.startTag !== 'object') {
          // Skip if source code location is not available
          continue;
        }

        recorder.remove(
          offset + currentNode.sourceCodeLocation.startTag.startOffset,
          currentNode.sourceCodeLocation.startTag.endOffset -
            currentNode.sourceCodeLocation.startTag.startOffset,
        );
        recorder.insertRight(
          offset + currentNode.sourceCodeLocation.startTag.startOffset,
          callback('open', tagName, currentNode, content),
        );
        if (currentNode.sourceCodeLocation.endTag?.startOffset) {
          recorder.remove(
            offset + currentNode.sourceCodeLocation.endTag.startOffset,
            currentNode.sourceCodeLocation.endTag.endOffset -
              currentNode.sourceCodeLocation.endTag.startOffset,
          );
          recorder.insertRight(
            offset + currentNode.sourceCodeLocation.endTag.startOffset,
            callback('close', tagName, currentNode, content),
          );
        }
      }
    }
    if (
      // Only traverse child nodes if the current node is not a self-closing tag
      (!isElement(currentNode) ||
        currentNode?.sourceCodeLocation?.endTag?.startOffset) &&
      isParentNode(currentNode)
    ) {
      nodeQueue.push(...currentNode.childNodes.filter(isElement));
    }
  }
}

function safeSubstring(content: string, start: number, end: number): string {
  return start < end && start < content.length && end < content.length
    ? content.substring(start, end)
    : '';
}

export function getAttributeValueText<T extends string>(
  content: string,
  node: ElementWithLocation,
  attribute: T,
): string {
  return safeSubstring(
    content,
    node.sourceCodeLocation.attrs[attribute.toLowerCase()].startOffset +
      attribute.length,
    node.sourceCodeLocation.attrs[attribute.toLowerCase()].endOffset,
  );
}

/**
 * Removes the attribute and the whitespace before it, if the element has it.
 */
export function removeAttribute(
  recorder: UpdateRecorder,
  content: string,
  offset: number,
  node: ElementWithLocation,
  attribute: string,
): void {
  const location: Token.Location | undefined =
    node.sourceCodeLocation.attrs?.[attribute.toLowerCase()];

  if (!location) {
    return;
  }

  let start = location.startOffset;
  while (/\s/.test(content.charAt(start - 1))) {
    start--;
  }

  recorder.remove(offset + start, location.endOffset - start);
}

/**
 * Inserts `<!-- comment -->` above the element in `content`, where the
 * element's template starts at `offset`. It goes on its own line at the
 * element's indentation, unless the template is in a single- or double-quoted
 * string, which can't span lines.
 */
export function addTodoComment(
  recorder: UpdateRecorder,
  content: string,
  offset: number,
  element: ElementWithLocation,
  comment: string,
): void {
  const start = offset + element.sourceCodeLocation.startOffset;
  const lineStart = content.lastIndexOf('\n', start - 1) + 1;
  const leadingText = content.slice(lineStart, start);
  const indent = /^\s*$/.test(leadingText) ? leadingText : '';
  const isQuoted = content[offset - 1] === "'" || content[offset - 1] === '"';
  const separator = isQuoted ? ' ' : getEOL(content) + indent;

  recorder.insertLeft(start, `<!-- ${comment} -->${separator}`);
}

/**
 * Replaces the attribute with `replacement`, if the element has it.
 */
export function replaceAttribute(
  recorder: UpdateRecorder,
  offset: number,
  node: ElementWithLocation,
  attribute: string,
  replacement: string,
): void {
  const location: Token.Location | undefined =
    node.sourceCodeLocation.attrs?.[attribute.toLowerCase()];

  if (!location) {
    return;
  }

  recorder.remove(
    offset + location.startOffset,
    location.endOffset - location.startOffset,
  );
  recorder.insertLeft(offset + location.startOffset, replacement);
}

/**
 * Swaps attributes in an HTML element based on a mapping of old attribute names to new attribute names.
 *
 * The function loops over each attribute in the node:
 * - If the attribute is in the mapping, it calls the optional callback function
 * - If the callback result is truthy, it adds the result to the output
 * - If the attribute is not in the mapping, it copies the attribute as-is
 */
export function swapAttributes<T extends string, U extends string>(
  node: ElementWithLocation,
  attributeSwaps: Record<T, U>,
  content: string,
  callback?: SwapAttributeCallback<T, U>,
): string {
  if (node.attrs.length === 0) {
    return '';
  }
  const result = [
    safeSubstring(
      content,
      node.sourceCodeLocation.startTag.startOffset + node.tagName.length + 1,
      node.sourceCodeLocation.attrs[node.attrs[0].name].startOffset,
    ),
  ];
  const swap = Object.fromEntries(
    Object.keys(attributeSwaps).map((key) => [key.toLowerCase(), key]),
  );

  const swapAttributeCallback: SwapAttributeCallback<T, U> =
    callback ??
    ((oldAttribute, newAttribute, node, content): string | null =>
      newAttribute
        ? newAttribute + getAttributeValueText(content, node, oldAttribute)
        : null);

  const copySpace = (index: number): void => {
    if (index > 0) {
      result.push(
        safeSubstring(
          content,
          node.sourceCodeLocation.attrs[node.attrs[index - 1].name].endOffset,
          node.sourceCodeLocation.attrs[node.attrs[index].name].startOffset,
        ),
      );
    }
  };

  node.attrs.forEach((attr: any, index: number) => {
    if (attr.name in swap) {
      const oldAttribute = swap[attr.name] as T;
      const newAttribute = attributeSwaps[oldAttribute] as U;
      const replacement =
        newAttribute &&
        swapAttributeCallback(oldAttribute, newAttribute, node, content);
      if (replacement) {
        copySpace(index);
        result.push(replacement);
      }
    } else {
      copySpace(index);
      result.push(
        safeSubstring(
          content,
          node.sourceCodeLocation.attrs[attr.name].startOffset,
          node.sourceCodeLocation.attrs[attr.name].endOffset,
        ),
      );
    }
  });
  return result.join('');
}

/**
 * Extracts the text content from a selector within element and returns it as a string.
 * If the element wraps anything more than a simple text node, an error is thrown.
 */
export function getText(text: DefaultTreeAdapterTypes.ChildNode[]): string {
  if (text.length === 1 && text[0].nodeName === '#text') {
    return (text[0] as DefaultTreeAdapterTypes.TextNode).value.trim();
  } else if (!text || text.length === 0) {
    return '';
  } else {
    // If the result contains something other than a single text node,
    // throw an error to indicate that the title cannot be converted.
    throw new Error(
      `The element contains additional markup that cannot be processed.`,
    );
  }
}
