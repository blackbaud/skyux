import { Tree, UpdateRecorder } from '@angular-devkit/schematics';

import ts from 'typescript';

import {
  ElementWithLocation,
  forEachTemplate,
  getAttributeValue,
  getElementsByTagName,
  getText,
  hasAncestorTag,
  isParentNode,
  parseTemplate,
  removeAttribute,
  replaceAttribute,
  replaceName,
  swapAttributes,
  swapTags,
} from './template';

/**
 * Applies `edit` to the first `<tag>` in `template` and returns the result.
 */
function editElement(
  template: string,
  tag: string,
  edit: (recorder: UpdateRecorder, element: ElementWithLocation) => void,
): string {
  const tree = Tree.empty();
  tree.create('template.html', template);
  const recorder = tree.beginUpdate('template.html');
  edit(recorder, getElementsByTagName(tag, parseTemplate(template))[0]);
  tree.commitUpdate(recorder);
  return tree.readText('template.html');
}

describe('template', () => {
  it('should parse a template string into a ParentNode', () => {
    const template = `<div>Test.</div>`;
    const parsed = parseTemplate(template);
    expect(parsed).toBeDefined();
    expect(parsed.childNodes.length).toBe(1);
    expect(parsed.childNodes[0].nodeName).toBe('div');
    expect(isParentNode(parsed)).toBe(true);
    expect(getElementsByTagName('div', parsed)).toHaveLength(1);
  });

  it('should swap tags', () => {
    const template = `<h1>Test.</h1><span>Example</span>`;
    const parsed = parseTemplate(template);
    expect(parsed).toBeDefined();
    const recorder = {
      insertLeft: jest.fn(),
      insertRight: jest.fn(),
      remove: jest.fn(),
    };
    const offset = 0;
    swapTags(
      template,
      recorder,
      offset,
      ['h1', 'span'],
      (position, oldTag) => {
        const char = position === 'open' ? '<' : '</';
        if (oldTag === 'h1') {
          return `${char}h2>`;
        } else if (oldTag === 'span') {
          return `${char}p>`;
        }
        throw new Error(`Unknown tag: ${oldTag}`);
      },
      parsed,
    );
    expect(recorder.remove).toHaveBeenCalledWith(0, 4);
    expect(recorder.remove).toHaveBeenCalledWith(9, 5);
    expect(recorder.insertRight).toHaveBeenCalledWith(0, '<h2>');
    expect(recorder.insertRight).toHaveBeenCalledWith(27, '</p>');
  });

  it('should keep a swapped close tag that directly follows a later-swapped close tag', () => {
    const path = 'test.html';
    const template = `<outer><inner></inner></outer>`;
    const tree = Tree.empty();
    tree.create(path, template);
    const parsed = parseTemplate(template);
    const recorder = tree.beginUpdate(path);
    const swap = (position: 'open' | 'close', oldTag: string): string =>
      `${position === 'open' ? '<' : '</'}new-${oldTag}>`;

    swapTags(
      template,
      recorder,
      0,
      ['outer'],
      swap,
      getElementsByTagName('outer', parsed)[0],
    );
    swapTags(
      template,
      recorder,
      0,
      ['inner'],
      swap,
      getElementsByTagName('inner', parsed)[0],
    );
    tree.commitUpdate(recorder);

    expect(tree.readText(path)).toBe(
      `<new-outer><new-inner></new-inner></new-outer>`,
    );
  });

  it('should swap attributes', () => {
    // Test basic attribute swapping
    const template = `<div class="old-class" id="test" data-old="value"></div>`;
    const parsed = parseTemplate(template);
    const divElement = getElementsByTagName('div', parsed)[0];

    const attributeSwaps = {
      class: 'className',
      'data-old': 'data-new',
    } as const;

    const result = swapAttributes(divElement, attributeSwaps, template);
    expect(result).toContain('className="old-class"');
    expect(result).toContain('data-new="value"');
    expect(result).toContain('id="test"'); // unchanged attribute should remain

    // Test with custom callback
    const customCallback = (
      oldAttr: string,
      newAttr: string,
      node: any,
      content: string,
    ) => {
      if (oldAttr === 'class') {
        return `${newAttr}="custom-value"`;
      }
      return null; // Skip this attribute
    };

    const customResult = swapAttributes(
      divElement,
      attributeSwaps,
      template,
      customCallback,
    );
    expect(customResult).toContain('className="custom-value"');
    expect(customResult).not.toContain('data-new'); // Should be skipped due to null return

    // Test element with no attributes
    const noAttrsTemplate = `<div></div>`;
    const noAttrsParsed = parseTemplate(noAttrsTemplate);
    const noAttrsElement = getElementsByTagName('div', noAttrsParsed)[0];
    const noAttrsResult = swapAttributes(
      noAttrsElement,
      attributeSwaps,
      noAttrsTemplate,
    );
    expect(noAttrsResult).toBe('');

    // Test element with single attribute
    const singleAttrTemplate = `<div class="test"></div>`;
    const singleAttrParsed = parseTemplate(singleAttrTemplate);
    const singleAttrElement = getElementsByTagName('div', singleAttrParsed)[0];
    const singleAttrResult = swapAttributes(
      singleAttrElement,
      { class: 'className' },
      singleAttrTemplate,
    );
    expect(singleAttrResult).toContain('className="test"');
  });

  it('should get text', () => {
    // Should retrieve text from a single text node
    const singleTextTemplate = `<div>Hello World</div>`;
    const singleTextParsed = parseTemplate(singleTextTemplate);
    const divElement = getElementsByTagName('div', singleTextParsed)[0];
    const singleTextResult = getText(divElement.childNodes);
    expect(singleTextResult).toBe('Hello World');

    // Should return empty string if text is falsy or empty
    const emptyTemplate = `<div></div>`;
    const emptyParsed = parseTemplate(emptyTemplate);
    const emptyDivElement = getElementsByTagName('div', emptyParsed)[0];
    const emptyResult = getText(emptyDivElement.childNodes);
    expect(emptyResult).toBe('');

    const whitespaceTemplate = `<div>   </div>`;
    const whitespaceParsed = parseTemplate(whitespaceTemplate);
    const whitespaceDivElement = getElementsByTagName(
      'div',
      whitespaceParsed,
    )[0];
    const whitespaceResult = getText(whitespaceDivElement.childNodes);
    expect(whitespaceResult).toBe('');

    // Should throw an error if there are multiple nodes provided
    const multipleNodesTemplate = `<div>Text <span>more text</span></div>`;
    const multipleNodesParsed = parseTemplate(multipleNodesTemplate);
    const multipleDivElement = getElementsByTagName(
      'div',
      multipleNodesParsed,
    )[0];
    expect(() => getText(multipleDivElement.childNodes)).toThrow(
      'The element contains additional markup that cannot be processed.',
    );
  });

  it('should detect an ancestor tag', () => {
    const template = `<sky-list-view-grid><sky-grid-column id="nested"></sky-grid-column></sky-list-view-grid><sky-grid-column id="sibling"></sky-grid-column>`;
    const parsed = parseTemplate(template);
    const columns = getElementsByTagName('sky-grid-column', parsed);
    expect(columns).toHaveLength(2);
    const nested = columns.find((column) =>
      column.attrs.some(
        (attr) => attr.name === 'id' && attr.value === 'nested',
      ),
    )!;
    const sibling = columns.find((column) =>
      column.attrs.some(
        (attr) => attr.name === 'id' && attr.value === 'sibling',
      ),
    )!;
    expect(hasAncestorTag(nested, 'sky-list-view-grid')).toBe(true);
    expect(hasAncestorTag(sibling, 'sky-list-view-grid')).toBe(false);
    expect(hasAncestorTag(nested, 'sky-grid')).toBe(false);
  });

  describe('forEachTemplate', () => {
    function getTemplates(
      filePath: string,
      content: string,
    ): [string, number, string][] {
      const tree = Tree.empty();
      tree.create(filePath, content);
      const templates: [string, number, string][] = [];
      forEachTemplate(tree, filePath, (template, offset, quote) =>
        templates.push([template, offset, quote]),
      );
      return templates;
    }

    it('should pass an HTML file as one template', () => {
      expect(getTemplates('/test.html', '<div></div>')).toEqual([
        ['<div></div>', 0, ''],
      ]);
    });

    it("should pass each of a TypeScript file's inline templates with its offset and quote", () => {
      const content = [
        `import { Component } from '@angular/core';`,
        `@Component({ selector: 'app-a', template: '<a></a>' })`,
        `export class AComponent {}`,
        '@Component({ selector: `app-b`, template: `<b></b>` })',
        `export class BComponent {}`,
      ].join('\n');

      expect(getTemplates('/test.ts', content)).toEqual([
        ['<a></a>', content.indexOf('<a>'), "'"],
        ['<b></b>', content.indexOf('<b>'), '`'],
      ]);
    });

    it('should pass nothing for a TypeScript file without inline templates', () => {
      expect(getTemplates('/test.ts', `export const a = '<a></a>';`)).toEqual(
        [],
      );
    });

    it('should use an already parsed source instead of parsing the file again', () => {
      const content = [
        `import { Component } from '@angular/core';`,
        `@Component({ selector: 'app-a', template: '<a></a>' })`,
        `export class AComponent {}`,
      ].join('\n');
      const tree = Tree.empty();
      tree.create('/test.ts', content);
      const source = ts.createSourceFile(
        '/test.ts',
        content,
        ts.ScriptTarget.Latest,
        true,
      );
      const readText = jest.spyOn(tree, 'readText');
      const templates: string[] = [];

      forEachTemplate(
        tree,
        '/test.ts',
        (template) => templates.push(template),
        source,
      );

      expect(templates).toEqual(['<a></a>']);
      expect(readText).not.toHaveBeenCalled();
    });
  });

  it('should get an attribute value by its case-sensitive name', () => {
    const [element] = getElementsByTagName(
      'div',
      parseTemplate(`<div fooBar="baz" [qux]="quux" empty></div>`),
    );

    expect(getAttributeValue(element, 'fooBar')).toBe('baz');
    expect(getAttributeValue(element, '[qux]')).toBe('quux');
    expect(getAttributeValue(element, 'empty')).toBe('');
    expect(getAttributeValue(element, 'missing')).toBeUndefined();
  });

  it('should remove an attribute and the whitespace before it', () => {
    const template = `<p>\n  <div id="a"\n    fooBar="baz" class="c"></div>\n</p>`;

    expect(
      editElement(template, 'div', (recorder, element) =>
        removeAttribute(recorder, template, 0, element, 'fooBar'),
      ),
    ).toBe(`<p>\n  <div id="a" class="c"></div>\n</p>`);
  });

  it('should remove an attribute from a template at an offset', () => {
    const template = `<div fooBar="baz"></div>`;
    const tree = Tree.empty();
    tree.create('test.ts', `template: '${template}'`);
    const recorder = tree.beginUpdate('test.ts');
    const [element] = getElementsByTagName('div', parseTemplate(template));

    removeAttribute(recorder, template, 11, element, 'fooBar');
    tree.commitUpdate(recorder);

    expect(tree.readText('test.ts')).toBe(`template: '<div></div>'`);
  });

  it('should replace an attribute', () => {
    const template = `<div id="a" [fooBar]="baz"></div>`;

    expect(
      editElement(template, 'div', (recorder, element) =>
        replaceAttribute(recorder, 0, element, '[fooBar]', 'inset'),
      ),
    ).toBe(`<div id="a" inset></div>`);
  });

  it('should leave an element without the attribute unchanged', () => {
    const template = `<div id="a"></div>`;

    expect(
      editElement(template, 'div', (recorder, element) => {
        removeAttribute(recorder, template, 0, element, 'fooBar');
        replaceAttribute(recorder, 0, element, '[fooBar]', 'inset');
      }),
    ).toBe(template);
  });

  it('should replace a name', () => {
    const template = `<old-tag></old-tag>`;

    expect(
      editElement(template, 'old-tag', (recorder, element) => {
        replaceName(
          recorder,
          element.sourceCodeLocation.startTag.startOffset + 1,
          'old-tag',
          'new',
        );
        replaceName(
          recorder,
          element.sourceCodeLocation.endTag.startOffset + 2,
          'old-tag',
          'new',
        );
      }),
    ).toBe(`<new></new>`);
  });
});
