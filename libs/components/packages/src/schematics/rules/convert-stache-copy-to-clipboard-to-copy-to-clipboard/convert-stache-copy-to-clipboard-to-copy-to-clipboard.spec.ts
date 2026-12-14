import { tags } from '@angular-devkit/core';
import {
  SchematicTestRunner,
  UnitTestTree,
} from '@angular-devkit/schematics/testing';

import { EOL } from 'node:os';

import { createTestApp, createTestLibrary } from '../../testing/scaffold';

const { stripIndent, stripIndents } = tags;

describe('Convert Stache copy to clipboard to copy to clipboard', () => {
  const runner = new SchematicTestRunner(
    'schematics',
    require.resolve('../../../../collection.json'),
  );

  const STACHE_PACKAGE = '@blackbaud/skyux-lib-clipboard';
  const STACHE_CODE_BLOCK_PACKAGE = '@blackbaud/skyux-lib-code-block';

  const warnings: string[] = [];

  /**
   * The TODO added above a copy to clipboard button whose descriptor couldn't
   * be found, which gets a placeholder `copyTargetDescriptor`.
   */
  function todo(quote = '"'): string {
    return `Replace copyTargetDescriptor=${quote}text${quote} with a short description of the copied content, such as ${quote}event link${quote}.`;
  }

  function todoComment(quote = '"'): string {
    return `<!-- TODO: copy-to-clipboard-migration: ${todo(quote)} -->`;
  }

  beforeAll(() => {
    runner.logger.subscribe((entry) => {
      if (entry.level === 'warn') {
        warnings.push(entry.message);
      }
    });
  });

  beforeEach(() => {
    warnings.length = 0;
  });

  async function setup(
    files: Record<string, string>,
    dependencies: Record<string, string> = { [STACHE_PACKAGE]: '14.0.0' },
  ): Promise<UnitTestTree> {
    const tree = await createTestApp(runner, { projectName: 'test-app' });
    const packageJson = JSON.parse(tree.readText('package.json'));
    Object.assign(packageJson.dependencies, dependencies);
    tree.overwrite('package.json', JSON.stringify(packageJson, null, 2));

    for (const [filePath, content] of Object.entries(files)) {
      tree.create(filePath, content);
    }

    return tree;
  }

  function convert(tree: UnitTestTree): Promise<UnitTestTree> {
    return runner.runSchematic(
      'convert-stache-copy-to-clipboard-to-copy-to-clipboard',
      { project: 'test-app' },
      tree,
    );
  }

  function getDependencies(tree: UnitTestTree): Record<string, string> {
    return JSON.parse(tree.readText('package.json')).dependencies;
  }

  const standaloneComponent = stripIndents`
    import { Component } from '@angular/core';
    import { SkyClipboardModule } from '${STACHE_PACKAGE}';

    @Component({
      selector: 'app-foo',
      imports: [SkyClipboardModule],
      templateUrl: './foo.component.html',
    })
    export class FooComponent {}
  `;

  /**
   * Converts a template used by a standalone component that imports
   * `SkyClipboardModule`.
   */
  async function convertTemplate(template: string): Promise<string> {
    const result = await convert(
      await setup({
        'src/app/foo.component.ts': standaloneComponent,
        'src/app/foo.component.html': template,
      }),
    );

    return result.readText('src/app/foo.component.html');
  }

  it('should swap SkyClipboardModule for SkyCopyToClipboard in a standalone component', async () => {
    const tree = await setup({
      'src/app/foo.component.ts': stripIndents`
        import { Component } from '@angular/core';
        import { SkyClipboardModule } from '${STACHE_PACKAGE}';

        @Component({
          selector: 'app-foo',
          imports: [SkyClipboardModule],
          template: '<span #link>link</span><sky-copy-to-clipboard [copyTarget]="link" />',
        })
        export class FooComponent {}
      `,
    });

    const result = await convert(tree);

    expect(result.readText('src/app/foo.component.ts')).toEqual(stripIndents`
      import { Component } from '@angular/core';
      import { SkyCopyToClipboard } from '@skyux/forms';

      @Component({
        selector: 'app-foo',
        imports: [SkyCopyToClipboard],
        template: '<span #link>link</span>${todoComment()} <sky-copy-to-clipboard copyTargetDescriptor="text" [copyTarget]="link" />',
      })
      export class FooComponent {}
    `);
    const dependencies = getDependencies(result);
    expect(dependencies['@skyux/forms']).toEqual('0.0.0-PLACEHOLDER');
    expect(dependencies['@skyux/popovers']).toEqual('0.0.0-PLACEHOLDER');
    expect(dependencies[STACHE_PACKAGE]).toBeUndefined();
    expect(warnings).toEqual([`"/src/app/foo.component.ts:7": ${todo()}`]);
  });

  it('should convert a multi-line tag in an NgModule-declared component template', async () => {
    const tree = await setup({
      'src/app/foo.module.ts': stripIndents`
        import { NgModule } from '@angular/core';
        import { SkyClipboardModule } from '${STACHE_PACKAGE}';

        import { FooComponent } from './foo.component';

        @NgModule({
          declarations: [FooComponent],
          imports: [SkyClipboardModule],
        })
        export class FooModule {}
      `,
      'src/app/foo.component.ts': stripIndents`
        import { Component } from '@angular/core';

        @Component({
          selector: 'app-foo',
          standalone: false,
          templateUrl: './foo.component.html',
        })
        export class FooComponent {}
      `,
      'src/app/foo.component.html': stripIndent`
        <div>
          <span #link>link</span>
          <sky-copy-to-clipboard
            buttonText="Copy"
            buttonClickedText="Copied!"
            buttonType="icon-borderless"
            [copyTarget]="link"
          />
        </div>
      `,
    });

    const result = await convert(tree);

    expect(result.readText('src/app/foo.module.ts')).toContain(
      `import { SkyCopyToClipboard } from '@skyux/forms';`,
    );
    expect(result.readText('src/app/foo.module.ts')).toContain(
      'imports: [SkyCopyToClipboard]',
    );
    expect(result.readText('src/app/foo.component.html')).toEqual(stripIndent`
      <div>
        <span #link>link</span>
        ${todoComment()}
        <sky-copy-to-clipboard copyTargetDescriptor="text"
          buttonStyle="icon-borderless"
          [copyTarget]="link"
        />
      </div>
    `);
    expect(warnings).toEqual([`"/src/app/foo.component.html:3": ${todo()}`]);
  });

  it('should remove the module from a file that does not render the component', async () => {
    const tree = await setup({
      'src/app/foo.component.ts': stripIndents`
        import { Component } from '@angular/core';
        import { SkyClipboardModule } from '${STACHE_PACKAGE}';

        @Component({
          selector: 'app-foo',
          imports: [SkyClipboardModule],
          template: '<sky-copy-to-clipboard copyTargetDescriptor="link" [copyTarget]="link" />',
        })
        export class FooComponent {}
      `,
      'src/app/bar.component.ts': stripIndents`
        import { Component } from '@angular/core';
        import { SkyClipboardModule } from '${STACHE_PACKAGE}';

        @Component({
          selector: 'app-bar',
          imports: [SkyClipboardModule],
          template: '<p>bar</p>',
        })
        export class BarComponent {}
      `,
    });

    const result = await convert(tree);

    expect(result.readText('src/app/foo.component.ts')).toContain(
      'imports: [SkyCopyToClipboard]',
    );
    expect(result.readText('src/app/bar.component.ts')).toEqual(stripIndents`
      import { Component } from '@angular/core';

      @Component({
        selector: 'app-bar',
        imports: [],
        template: '<p>bar</p>',
      })
      export class BarComponent {}
    `);
    expect(warnings).toEqual([]);
  });

  it('should only remove the unused module when no file renders the component', async () => {
    const tree = await setup({
      'src/app/bar.component.ts': stripIndents`
        import { Component } from '@angular/core';
        import { SkyClipboardModule } from '${STACHE_PACKAGE}';

        @Component({
          selector: 'app-bar',
          imports: [SkyClipboardModule],
          template: '<p>bar</p>',
        })
        export class BarComponent {}
      `,
    });

    const result = await convert(tree);

    expect(result.readText('src/app/bar.component.ts')).not.toContain(
      'SkyClipboardModule',
    );
    const dependencies = getDependencies(result);
    expect(dependencies[STACHE_PACKAGE]).toBeUndefined();
    expect(dependencies['@skyux/forms']).toBeUndefined();
  });

  describe('Stache code block', () => {
    it('should keep the Stache package, which Stache code block peers on', async () => {
      const result = await convert(
        await setup(
          {
            'src/app/foo.component.ts': standaloneComponent,
            'src/app/foo.component.html':
              '<sky-copy-to-clipboard copyTargetDescriptor="link" [copyTarget]="link" />',
          },
          {
            [STACHE_PACKAGE]: '14.0.0',
            [STACHE_CODE_BLOCK_PACKAGE]: '14.0.0',
          },
        ),
      );

      const dependencies = getDependencies(result);
      expect(dependencies[STACHE_PACKAGE]).toEqual('14.0.0');
      expect(dependencies['@skyux/forms']).toEqual('0.0.0-PLACEHOLDER');
    });

    it("should keep the Stache package when the library's own package.json lists Stache code block", async () => {
      const tree = await createTestLibrary(runner, { projectName: 'my-lib' });
      const libraryPackageJsonPath = 'projects/my-lib/package.json';
      const libraryPackageJson = JSON.parse(
        tree.readText(libraryPackageJsonPath),
      );
      Object.assign(libraryPackageJson.peerDependencies, {
        [STACHE_PACKAGE]: '^14.0.0',
        [STACHE_CODE_BLOCK_PACKAGE]: '^14.0.0',
      });
      tree.overwrite(
        libraryPackageJsonPath,
        JSON.stringify(libraryPackageJson, null, 2),
      );
      tree.create(
        'projects/my-lib/src/lib/foo.component.ts',
        stripIndents`
          import { Component } from '@angular/core';
          import { SkyClipboardModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'lib-foo',
            imports: [SkyClipboardModule],
            template: '<sky-copy-to-clipboard copyTargetDescriptor="link" [copyTarget]="link" />',
          })
          export class FooComponent {}
        `,
      );

      const result = await runner.runSchematic(
        'convert-stache-copy-to-clipboard-to-copy-to-clipboard',
        { project: 'my-lib' },
        tree,
      );

      expect(
        JSON.parse(result.readText(libraryPackageJsonPath)).peerDependencies,
      ).toEqual(
        expect.objectContaining({
          [STACHE_PACKAGE]: '^14.0.0',
          '@skyux/forms': '0.0.0-PLACEHOLDER',
        }),
      );
    });

    it('should keep the Stache package when only removing an unused module', async () => {
      const result = await convert(
        await setup(
          {
            'src/app/foo.component.ts': standaloneComponent,
            'src/app/foo.component.html': '<p>foo</p>',
          },
          {
            [STACHE_PACKAGE]: '14.0.0',
            [STACHE_CODE_BLOCK_PACKAGE]: '14.0.0',
          },
        ),
      );

      expect(getDependencies(result)[STACHE_PACKAGE]).toEqual('14.0.0');
    });
  });

  describe('copyTargetDescriptor', () => {
    it('should take it from an ariaLabel or buttonText that reads "Copy {descriptor}"', async () => {
      const result = await convertTemplate(stripIndent`
        <sky-copy-to-clipboard ariaLabel="Copy message ID" [copyTarget]="a" />
        <sky-copy-to-clipboard ariaLabel="Copy the event link to the clipboard" [copyTarget]="b" />
        <sky-copy-to-clipboard buttonText="Copy API key" [copyTarget]="c" />
      `);

      expect(result).toEqual(stripIndent`
        <sky-copy-to-clipboard copyTargetDescriptor="message ID" [copyTarget]="a" />
        <sky-copy-to-clipboard copyTargetDescriptor="the event link" [copyTarget]="b" />
        <sky-copy-to-clipboard copyTargetDescriptor="API key" [copyTarget]="c" />
      `);
      expect(warnings).toEqual([
        `"/src/app/foo.component.html:3" sets "buttonText", which was removed. "SkyCopyToClipboard" always shows "Copy" in its default style.`,
      ]);
    });

    it('should prefer the ariaLabel over the buttonText', async () => {
      const result = await convertTemplate(
        '<sky-copy-to-clipboard ariaLabel="Copy link" buttonText="Copy URL" [copyTarget]="a" />',
      );

      expect(result).toEqual(
        '<sky-copy-to-clipboard copyTargetDescriptor="link" [copyTarget]="a" />',
      );
    });

    it('should set a placeholder with a TODO when no descriptor can be found', async () => {
      const result = await convertTemplate(stripIndent`
        <sky-copy-to-clipboard ariaLabel="Copy to clipboard" [copyTarget]="a" />
        <sky-copy-to-clipboard ariaLabel="Clipboard button" [copyTarget]="b" />
        <sky-copy-to-clipboard [ariaLabel]="label" [copyTarget]="c" />
        <sky-copy-to-clipboard buttonText="Copy {{ name }}" [copyTarget]="d" />
      `);

      expect(result).toEqual(stripIndent`
        ${todoComment()}
        <sky-copy-to-clipboard copyTargetDescriptor="text" [copyTarget]="a" />
        ${todoComment()}
        <sky-copy-to-clipboard copyTargetDescriptor="text" [copyTarget]="b" />
        ${todoComment()}
        <sky-copy-to-clipboard copyTargetDescriptor="text" [copyTarget]="c" />
        ${todoComment()}
        <sky-copy-to-clipboard copyTargetDescriptor="text" [copyTarget]="d" />
      `);
      const ariaLabelWarning =
        'sets "ariaLabel", which was removed. "SkyCopyToClipboard" labels its button "Copy {copyTargetDescriptor} to clipboard", so describe the copied content in "copyTargetDescriptor" instead.';
      expect(warnings).toEqual([
        `"/src/app/foo.component.html:1": ${todo()}`,
        `"/src/app/foo.component.html:2": ${todo()}`,
        `"/src/app/foo.component.html:2" ${ariaLabelWarning}`,
        `"/src/app/foo.component.html:3": ${todo()}`,
        `"/src/app/foo.component.html:3" ${ariaLabelWarning}`,
        `"/src/app/foo.component.html:4": ${todo()}`,
        `"/src/app/foo.component.html:4" sets "buttonText", which was removed. "SkyCopyToClipboard" always shows "Copy" in its default style.`,
      ]);
    });

    it('should keep an existing copyTargetDescriptor', async () => {
      const template = stripIndent`
        <sky-copy-to-clipboard copyTargetDescriptor="link" [copyTarget]="a" />
        <sky-copy-to-clipboard [copyTargetDescriptor]="name" [copyTarget]="b" />
      `;

      expect(await convertTemplate(template)).toEqual(template);
      expect(warnings).toEqual([]);
    });

    it('should use single quotes in a double-quoted inline template', async () => {
      const result = await convert(
        await setup({
          'src/app/foo.component.ts': stripIndents`
            import { Component } from '@angular/core';
            import { SkyClipboardModule } from '${STACHE_PACKAGE}';

            @Component({
              selector: 'app-foo',
              imports: [SkyClipboardModule],
              template: "<sky-copy-to-clipboard [copyTarget]='link' />",
            })
            export class FooComponent {}
          `,
        }),
      );

      expect(result.readText('src/app/foo.component.ts')).toContain(
        `template: "${todoComment("'")} <sky-copy-to-clipboard copyTargetDescriptor='text' [copyTarget]='link' />",`,
      );
    });

    it('should not take a descriptor with a line break, which would end a quoted inline template', async () => {
      const result = await convert(
        await setup({
          'src/app/foo.component.ts': stripIndents`
            import { Component } from '@angular/core';
            import { SkyClipboardModule } from '${STACHE_PACKAGE}';

            @Component({
              selector: 'app-foo',
              imports: [SkyClipboardModule],
              template: '<sky-copy-to-clipboard ariaLabel="Copy event&#10;link" [copyTarget]="link" />',
            })
            export class FooComponent {}
          `,
        }),
      );

      expect(result.readText('src/app/foo.component.ts')).toContain(
        `template: '${todoComment()} <sky-copy-to-clipboard copyTargetDescriptor="text" [copyTarget]="link" />',`,
      );
    });

    // Each case uses its own file, because `logOnce` logs a message only once.
    it.each([
      [
        'with an escape sequence',
        'escaped',
        String.raw`template: "<sky-copy-to-clipboard ariaLabel=\"Copy event link\" [copyTarget]=\"link\" />",`,
      ],
      [
        'in parentheses',
        'parenthesized',
        `template: ('<sky-copy-to-clipboard [copyTarget]="link" />'),`,
      ],
      [
        'in a constant',
        'constant',
        `template: TEMPLATE,`,
        `const TEMPLATE = '<sky-copy-to-clipboard [copyTarget]="link" />';`,
      ],
    ])(
      'should warn about an inline template %s and change nothing',
      async (_description, name, templateProperty, declaration = '') => {
        const filePath = `src/app/${name}.component.ts`;
        const component = [
          `import { Component } from '@angular/core';`,
          `import { SkyClipboardModule } from '${STACHE_PACKAGE}';`,
          '',
          declaration,
          '@Component({',
          `  selector: 'app-${name}',`,
          '  imports: [SkyClipboardModule],',
          `  ${templateProperty}`,
          '})',
          'export class FooComponent {}',
        ].join('\n');
        const result = await convert(await setup({ [filePath]: component }));

        expect(result.readText(filePath)).toEqual(component);
        expect(getDependencies(result)[STACHE_PACKAGE]).toBeDefined();
        expect(warnings).toEqual([
          `"/${filePath}" has a "<sky-copy-to-clipboard>" element that isn't in a plain string template, or is in one with an escape sequence, which this schematic can't convert, so no files were changed. Move the element into a string literal "template" without escape sequences, or convert it manually, then run this schematic again.`,
        ]);
      },
    );

    it('should add the TODO on its own line in a backtick inline template', async () => {
      const result = await convert(
        await setup({
          'src/app/foo.component.ts': [
            `import { Component } from '@angular/core';`,
            `import { SkyClipboardModule } from '${STACHE_PACKAGE}';`,
            '',
            '@Component({',
            `  selector: 'app-foo',`,
            '  imports: [SkyClipboardModule],',
            '  template: `',
            '    <sky-copy-to-clipboard [copyTarget]="link" />',
            '  `,',
            '})',
            'export class FooComponent {}',
          ].join('\n'),
        }),
      );

      expect(result.readText('src/app/foo.component.ts')).toContain(
        [
          '  template: `',
          `    ${todoComment()}`,
          '    <sky-copy-to-clipboard copyTargetDescriptor="text" [copyTarget]="link" />',
          '  `,',
        ].join('\n'),
      );
      expect(warnings).toEqual([`"/src/app/foo.component.ts:8": ${todo()}`]);
    });
  });

  describe('removed inputs', () => {
    it('should remove default text without a warning', async () => {
      const result = await convertTemplate(
        '<sky-copy-to-clipboard copyTargetDescriptor="link" buttonText=" copy " buttonClickedText="Copied" [copyTarget]="a" />',
      );

      expect(result).toEqual(
        '<sky-copy-to-clipboard copyTargetDescriptor="link" [copyTarget]="a" />',
      );
      expect(warnings).toEqual([]);
    });

    it('should remove custom, interpolated and bound values with a warning', async () => {
      const result = await convertTemplate(stripIndent`
        <sky-copy-to-clipboard
          copyTargetDescriptor="link"
          [buttonText]="text"
          buttonClickedText="{{ 'copied' | skyAppResources }}"
          [ariaLabelledBy]="labelId"
          title="Copy the link"
          [copyTarget]="a"
        />
      `);

      expect(result).toEqual(stripIndent`
        <sky-copy-to-clipboard
          copyTargetDescriptor="link"
          [copyTarget]="a"
        />
      `);
      const where = '"/src/app/foo.component.html:1"';
      expect(warnings).toEqual([
        `${where} sets "buttonText", which was removed. "SkyCopyToClipboard" always shows "Copy" in its default style.`,
        `${where} sets "buttonClickedText", which was removed. "SkyCopyToClipboard" shows whether the copy succeeded in a popover.`,
        `${where} sets "ariaLabelledBy", which was removed. "SkyCopyToClipboard" labels its button "Copy {copyTargetDescriptor} to clipboard", so describe the copied content in "copyTargetDescriptor" instead.`,
        `${where} sets "title", which was removed because "SkyCopyToClipboard" doesn't support it.`,
      ]);
    });
  });

  it('should rename a static or bound buttonType to buttonStyle', async () => {
    const result = await convertTemplate(stripIndent`
      <sky-copy-to-clipboard copyTargetDescriptor="a" buttonType="default" [copyTarget]="a" />
      <sky-copy-to-clipboard copyTargetDescriptor="b" [buttonType]="style" [copyTarget]="b" />
    `);

    expect(result).toEqual(stripIndent`
      <sky-copy-to-clipboard copyTargetDescriptor="a" buttonStyle="default" [copyTarget]="a" />
      <sky-copy-to-clipboard copyTargetDescriptor="b" [buttonStyle]="style" [copyTarget]="b" />
    `);
  });

  it('should warn about a missing copyTarget', async () => {
    const result = await convertTemplate(
      '<sky-copy-to-clipboard></sky-copy-to-clipboard>',
    );

    expect(result).toEqual(
      `${todoComment()}${EOL}<sky-copy-to-clipboard copyTargetDescriptor="text"></sky-copy-to-clipboard>`,
    );
    expect(warnings).toEqual([
      `"/src/app/foo.component.html:1" has no "copyTarget", which "SkyCopyToClipboard" requires. Bind it to the element that contains the content to copy.`,
      `"/src/app/foo.component.html:1": ${todo()}`,
    ]);
  });

  it('should keep an existing @skyux/forms version', async () => {
    const result = await convert(
      await setup(
        {
          'src/app/foo.component.ts': standaloneComponent,
          'src/app/foo.component.html':
            '<sky-copy-to-clipboard copyTargetDescriptor="link" [copyTarget]="link" />',
        },
        { [STACHE_PACKAGE]: '14.0.0', '@skyux/forms': '15.18.0' },
      ),
    );

    expect(getDependencies(result)['@skyux/forms']).toEqual('15.18.0');
  });

  it('should produce the same result when run twice', async () => {
    const once = await convert(
      await setup({
        'src/app/foo.component.ts': standaloneComponent,
        'src/app/foo.component.html':
          '<sky-copy-to-clipboard buttonText="Copy" [copyTarget]="link" />',
      }),
    );
    const template = once.readText('src/app/foo.component.html');
    const component = once.readText('src/app/foo.component.ts');

    const twice = await convert(once);

    expect(template).toEqual(
      `${todoComment()}${EOL}<sky-copy-to-clipboard copyTargetDescriptor="text" [copyTarget]="link" />`,
    );
    expect(twice.readText('src/app/foo.component.html')).toEqual(template);
    expect(twice.readText('src/app/foo.component.ts')).toEqual(component);
  });

  describe('unconvertible projects', () => {
    const template = '<sky-copy-to-clipboard [copyTarget]="link" />';

    async function expectUnchanged(
      files: Record<string, string>,
    ): Promise<void> {
      const tree = await setup({
        ...files,
        'src/app/foo.component.html': template,
      });
      const before = Object.fromEntries(
        Object.keys(files).map((filePath) => [
          filePath,
          tree.readText(filePath),
        ]),
      );

      const result = await convert(tree);

      for (const [filePath, content] of Object.entries(before)) {
        expect(result.readText(filePath)).toEqual(content);
      }
      expect(result.readText('src/app/foo.component.html')).toEqual(template);
      expect(getDependencies(result)[STACHE_PACKAGE]).toEqual('14.0.0');
    }

    it('should warn about an aliased import and change nothing', async () => {
      await expectUnchanged({
        'src/app/foo.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyClipboardModule as ClipboardModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [ClipboardModule],
            templateUrl: './foo.component.html',
          })
          export class FooComponent {}
        `,
      });

      expect(warnings).toEqual([
        `"/src/app/foo.component.ts" uses "SkyClipboardModule" or "SkyCopyToClipboardService" from "${STACHE_PACKAGE}" through an alias, a namespace import or a re-export, which this schematic does not convert, so no files were changed. Import them by name instead, then run this schematic again.`,
      ]);
    });

    it('should warn about SkyCopyToClipboardService and change nothing', async () => {
      await expectUnchanged({
        'src/app/foo.component.ts': standaloneComponent,
        'src/app/copy.service.ts': stripIndents`
          import { Injectable, inject } from '@angular/core';
          import { SkyCopyToClipboardService } from '${STACHE_PACKAGE}';

          @Injectable({ providedIn: 'root' })
          export class CopyService {
            readonly #clipboard = inject(SkyCopyToClipboardService);
          }
        `,
      });

      expect(warnings).toEqual([
        `"/src/app/copy.service.ts" uses "SkyCopyToClipboardService" from "${STACHE_PACKAGE}", which has no SKY UX replacement, so no files were changed. Replace it, for example with "navigator.clipboard.writeText()", then run this schematic again.`,
      ]);
    });

    it('should warn about a project that already uses SkyCopyToClipboard and change nothing', async () => {
      await expectUnchanged({
        'src/app/foo.component.ts': standaloneComponent,
        'src/app/bar.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyCopyToClipboard } from '@skyux/forms';

          @Component({
            selector: 'app-bar',
            imports: [SkyCopyToClipboard],
            template: '<sky-copy-to-clipboard copyTargetDescriptor="link" [copyTarget]="link" />',
          })
          export class BarComponent {}
        `,
      });

      expect(warnings).toEqual([
        `"/src/app/bar.component.ts" already uses "SkyCopyToClipboard" from "@skyux/forms", and this schematic can't tell its copy to clipboard buttons from Stache's, so no files were changed. Convert the remaining Stache copy to clipboard buttons manually.`,
      ]);
    });
  });

  it('should not change a project without Stache copy to clipboard usage', async () => {
    const component = stripIndents`
      import { Component } from '@angular/core';
      import { SkyCopyToClipboard } from '@skyux/forms';

      @Component({
        selector: 'app-foo',
        imports: [SkyCopyToClipboard],
        template: '<sky-copy-to-clipboard [copyTarget]="link" />',
      })
      export class FooComponent {}
    `;
    const tree = await setup({ 'src/app/foo.component.ts': component }, {});

    const result = await convert(tree);

    expect(result.readText('src/app/foo.component.ts')).toEqual(component);
    expect(getDependencies(result)['@skyux/forms']).toBeUndefined();
    expect(warnings).toEqual([]);
  });
});
