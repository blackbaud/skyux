import { tags } from '@angular-devkit/core';
import {
  SchematicTestRunner,
  UnitTestTree,
} from '@angular-devkit/schematics/testing';
import { EOL } from 'node:os';

import { createTestApp } from '../../testing/scaffold';

const { stripIndent, stripIndents } = tags;

describe('Convert Stache code block to code block', () => {
  const runner = new SchematicTestRunner(
    'schematics',
    require.resolve('../../../../collection.json'),
  );

  const STACHE_PACKAGE = '@blackbaud/skyux-lib-code-block';
  const BACKTICK = '`';
  const SUPPORTED_LANGUAGES =
    'arduino, asciidoc, bash, csharp, css, dos, gherkin, html, http, java, javascript, json, markdown, php, plaintext, powershell, python, sql, typescript, xml, yaml';

  const warnings: string[] = [];

  /**
   * The TODO added above a code block that had no file name, which gets a
   * placeholder `labelText`.
   */
  function todo(quote = '"'): string {
    return `<!-- TODO: code-block-migration: Replace labelText=${quote}Code${quote} with a label that describes the code, such as its file name. -->`;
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
      'convert-stache-code-block-to-code-block',
      { project: 'test-app' },
      tree,
    );
  }

  function getDependencies(tree: UnitTestTree): Record<string, string> {
    return JSON.parse(tree.readText('package.json')).dependencies;
  }

  /**
   * Converts a template used by a standalone component that imports
   * `SkyCodeBlockModule`.
   */
  async function convertTemplate(template: string): Promise<string> {
    const result = await convert(
      await setup({
        'src/app/foo.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [SkyCodeBlockModule],
            templateUrl: './foo.component.html',
          })
          export class FooComponent {}
        `,
        'src/app/foo.component.html': template,
      }),
    );

    return result.readText('src/app/foo.component.html');
  }

  it('should swap SkyCodeBlockModule for SkyCodeBlock in a standalone component', async () => {
    const tree = await setup({
      'src/app/foo.component.ts': stripIndents`
        import { Component } from '@angular/core';
        import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

        @Component({
          selector: 'app-foo',
          imports: [SkyCodeBlockModule],
          template: '<sky-code-block languageType="json" [code]="code" />',
        })
        export class FooComponent {}
      `,
    });

    const result = await convert(tree);

    expect(result.readText('src/app/foo.component.ts')).toEqual(stripIndents`
      import { Component } from '@angular/core';
      import { SkyCodeBlock } from '@skyux/code';

      @Component({
        selector: 'app-foo',
        imports: [SkyCodeBlock],
        template: '${todo()} <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="json" [code]="code" />',
      })
      export class FooComponent {}
    `);
    const dependencies = getDependencies(result);
    expect(dependencies['@skyux/code']).toEqual('0.0.0-PLACEHOLDER');
    expect(dependencies['@skyux/forms']).toEqual('0.0.0-PLACEHOLDER');
    expect(dependencies[STACHE_PACKAGE]).toBeUndefined();
    expect(warnings).toEqual([]);
  });

  it('should add only the SKY UX peers the workspace does not install', async () => {
    const tree = await setup(
      {
        'src/app/foo.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [SkyCodeBlockModule],
            template: '<sky-code-block [code]="code" />',
          })
          export class FooComponent {}
        `,
      },
      { [STACHE_PACKAGE]: '14.0.0', '@skyux/forms': '^15.0.0' },
    );
    // npm doesn't install a peer-only entry when `legacy-peer-deps` is set.
    const packageJson = JSON.parse(tree.readText('package.json'));
    packageJson.peerDependencies = { '@skyux/popovers': '^15.0.0' };
    tree.overwrite('package.json', JSON.stringify(packageJson, null, 2));

    const dependencies = getDependencies(await convert(tree));
    expect(dependencies['@skyux/forms']).toEqual('^15.0.0');
    expect(dependencies['@skyux/popovers']).toEqual('0.0.0-PLACEHOLDER');
  });

  it('should convert a multi-line inline template and a multi-line import', async () => {
    const tree = await setup({
      'src/app/foo.component.ts': stripIndent`
        import { Component } from '@angular/core';
        import {
          SkyCodeBlockModule,
          SkyCodeModule,
        } from '${STACHE_PACKAGE}';

        @Component({
          selector: 'app-foo',
          imports: [SkyCodeBlockModule, SkyCodeModule],
          template: ${BACKTICK}
            <sky-code>foo</sky-code>
            <sky-code-block
              languageType="markup"
              [code]="code"
            />
          ${BACKTICK},
        })
        export class FooComponent {}
      `,
    });

    const result = await convert(tree);

    expect(result.readText('src/app/foo.component.ts')).toEqual(stripIndent`
      import { Component } from '@angular/core';
      import {
        SkyCodeModule,
      } from '${STACHE_PACKAGE}';
      import { SkyCodeBlock } from '@skyux/code';

      @Component({
        selector: 'app-foo',
        imports: [SkyCodeBlock, SkyCodeModule],
        template: ${BACKTICK}
          <sky-code>foo</sky-code>
          ${todo()}
          <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code"
            languageType="html"
            [code]="code"
          />
        ${BACKTICK},
      })
      export class FooComponent {}
    `);
    // `SkyCodeModule` still needs the Stache package.
    const dependencies = getDependencies(result);
    expect(dependencies[STACHE_PACKAGE]).toEqual('14.0.0');
    expect(dependencies['@skyux/code']).toEqual('0.0.0-PLACEHOLDER');
  });

  it('should swap the module in an NgModule whose declared component renders a code block', async () => {
    const tree = await setup({
      'src/app/foo.module.ts': stripIndents`
        import { NgModule } from '@angular/core';
        import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

        import { FooComponent } from './foo.component';

        @NgModule({
          declarations: [FooComponent],
          imports: [SkyCodeBlockModule],
        })
        export class FooModule {}
      `,
      'src/app/foo.component.ts': stripIndents`
        import { Component } from '@angular/core';

        @Component({
          selector: 'app-foo',
          templateUrl: './foo.component.html',
          standalone: false,
        })
        export class FooComponent {}
      `,
      'src/app/foo.component.html':
        '<sky-code-block languageType="ts" [code]="code" />',
    });

    const result = await convert(tree);

    expect(result.readText('src/app/foo.module.ts')).toEqual(stripIndents`
      import { NgModule } from '@angular/core';

      import { FooComponent } from './foo.component';
      import { SkyCodeBlock } from '@skyux/code';

      @NgModule({
        declarations: [FooComponent],
        imports: [SkyCodeBlock],
      })
      export class FooModule {}
    `);
    expect(result.readText('src/app/foo.component.html')).toEqual(
      `${todo()}${EOL}<sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="typescript" [code]="code" />`,
    );
  });

  it('should remove the module from a file that does not render a code block', async () => {
    const tree = await setup({
      'src/app/block.component.ts': stripIndents`
        import { Component } from '@angular/core';
        import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

        @Component({
          selector: 'app-block',
          imports: [SkyCodeBlockModule],
          template: '<sky-code-block languageType="json" [code]="code" />',
        })
        export class BlockComponent {}
      `,
      'src/app/plain.component.ts': stripIndents`
        import { Component } from '@angular/core';
        import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

        @Component({
          selector: 'app-plain',
          imports: [SkyCodeBlockModule],
          template: '<p>No code</p>',
        })
        export class PlainComponent {}
      `,
    });

    const result = await convert(tree);

    expect(result.readText('src/app/block.component.ts')).toContain(
      'imports: [SkyCodeBlock]',
    );
    expect(result.readText('src/app/plain.component.ts')).toEqual(stripIndents`
      import { Component } from '@angular/core';

      @Component({
        selector: 'app-plain',
        imports: [],
        template: '<p>No code</p>',
      })
      export class PlainComponent {}
    `);
  });

  it('should only remove the unused module when no file renders a code block', async () => {
    const tree = await setup({
      'src/app/plain.component.ts': stripIndents`
        import { Component } from '@angular/core';
        import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

        @Component({
          selector: 'app-plain',
          imports: [SkyCodeBlockModule],
          template: '<p>No code</p>',
        })
        export class PlainComponent {}
      `,
      // Rendered with a code block component this schematic doesn't convert.
      'src/app/other.component.html': '<sky-code-block>foo</sky-code-block>',
    });

    const result = await convert(tree);

    expect(result.readText('src/app/plain.component.ts')).not.toContain(
      'SkyCodeBlock',
    );
    expect(result.readText('src/app/other.component.html')).toEqual(
      '<sky-code-block>foo</sky-code-block>',
    );
    const dependencies = getDependencies(result);
    expect(dependencies[STACHE_PACKAGE]).toBeUndefined();
    expect(dependencies['@skyux/code']).toBeUndefined();
    expect(warnings).toEqual([]);
  });

  describe('languageType', () => {
    it.each([
      ['json', 'json'],
      ['XML', 'xml'],
      ['TypeScript', 'typescript'],
      ['markup', 'html'],
      ['js', 'javascript'],
      ['C#', 'csharp'],
      ['shell', 'bash'],
      ['batch', 'dos'],
      ['plsql', 'sql'],
      ['yml', 'yaml'],
      ['Notepad', 'plaintext'],
      [' https ', 'http'],
      [' json ', 'json'],
    ])(
      'should convert "%s" to "%s"',
      async (stacheLanguageType, languageType) => {
        await expect(
          convertTemplate(
            `<sky-code-block languageType="${stacheLanguageType}" [code]="code" />`,
          ),
        ).resolves.toEqual(
          `${todo()}${EOL}<sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="${languageType}" [code]="code" />`,
        );
        expect(warnings).toEqual([]);
      },
    );

    it('should set a missing languageType to plaintext and warn', async () => {
      const result = await convertTemplate(stripIndent`
        <h2>Install</h2>
        <sky-code-block>npm install</sky-code-block>
        <sky-code-block
          fileName="app.ts"
          languageType
          [code]="code"
        />
        <sky-code-block languageType="undefined" [code]="code" />
      `);

      expect(result).toEqual(stripIndent`
        <h2>Install</h2>
        ${todo()}
        <sky-code-block languageType="plaintext" class="sky-theme-margin-bottom-xl" labelText="Code" [code]="codeBlock"></sky-code-block>
        <sky-code-block class="sky-theme-margin-bottom-xl"
          labelText="app.ts"
          languageType="plaintext"
          [code]="code"
        />
        ${todo()}
        <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="plaintext" [code]="code" />
      `);
      expect(warnings).toEqual(
        [2, 3, 8].map(
          (line) =>
            `"/src/app/foo.component.html:${line}" has no "languageType", which "SkyCodeBlock" requires, so it was set to "plaintext". Set it to the code's language to highlight it.`,
        ),
      );
    });

    it.each(['git', 'constructor'])(
      'should set the unsupported languageType "%s" to plaintext and warn',
      async (stacheLanguageType) => {
        const result = await convertTemplate(
          `<sky-code-block languageType="${stacheLanguageType}" [code]="code" />`,
        );

        expect(result).toEqual(
          `${todo()}${EOL}<sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="plaintext" [code]="code" />`,
        );
        expect(warnings).toEqual([
          `"/src/app/foo.component.html:1" sets "languageType" to "${stacheLanguageType}", which "SkyCodeBlock" doesn't support, so it was set to "plaintext". Set it to the closest supported language: ${SUPPORTED_LANGUAGES}.`,
        ]);
      },
    );

    it('should warn about an inline template with an escape sequence and leave it alone', async () => {
      // Interpolated, since `stripIndents` keeps a literal's raw backslashes.
      const template = `template: "<sky-code-block class=\\"example\\" [code]='code' />",`;
      const tree = await setup({
        'src/app/foo.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [SkyCodeBlockModule],
            ${template}
          })
          export class FooComponent {}
        `,
      });

      const result = await convert(tree);

      expect(result.readText('src/app/foo.component.ts')).toContain(template);
      expect(warnings).toEqual([
        `"/src/app/foo.component.ts" has an inline template with an escape sequence, which this schematic can't convert. Update its "<sky-code-block>" elements for "SkyCodeBlock" manually.`,
      ]);
    });

    it('should use single quotes in a double-quoted inline template', async () => {
      const tree = await setup({
        'src/app/foo.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [SkyCodeBlockModule],
            template: "<sky-code-block languageType='js' class='example a&quot;b' [code]='code' /><sky-code-block languageType='json' class=a&quot;b [code]='code' />",
          })
          export class FooComponent {}
        `,
      });

      const result = await convert(tree);

      expect(result.readText('src/app/foo.component.ts')).toContain(
        `template: "${todo("'")} <sky-code-block labelText='Code' languageType='javascript' class='example a&quot;b sky-theme-margin-bottom-xl' [code]='code' />${todo("'")} <sky-code-block labelText='Code' languageType='json' class='a&quot;b sky-theme-margin-bottom-xl' [code]='code' />",`,
      );
    });

    it('should warn about a bound languageType and leave it alone', async () => {
      const result = await convertTemplate(stripIndent`
        <sky-code-block [languageType]="language" [code]="code" />

        <sky-code-block languageType="{{ language }}" [code]="code" />
      `);

      expect(result).toEqual(stripIndent`
        ${todo()}
        <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" [languageType]="language" [code]="code" />

        ${todo()}
        <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="{{ language }}" [code]="code" />
      `);
      expect(warnings).toEqual(
        [1, 3].map(
          (line) =>
            `"/src/app/foo.component.html:${line}" binds "languageType", which this schematic can't convert. Make sure it's one of the languages that "SkyCodeBlock" supports: ${SUPPORTED_LANGUAGES}.`,
        ),
      );
    });

    it('should report the line of a code block in an inline template', async () => {
      const tree = await setup({
        'src/app/foo.component.ts': stripIndent`
          import { Component } from '@angular/core';
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [SkyCodeBlockModule],
            template: ${BACKTICK}
              <sky-code-block [code]="code" />
            ${BACKTICK},
          })
          export class FooComponent {}
        `,
      });

      const result = await convert(tree);

      expect(result.readText('src/app/foo.component.ts')).toContain(
        `${todo()}\n    <sky-code-block languageType="plaintext" class="sky-theme-margin-bottom-xl" labelText="Code" [code]="code" />`,
      );
      expect(warnings).toEqual([
        `"/src/app/foo.component.ts:8" has no "languageType", which "SkyCodeBlock" requires, so it was set to "plaintext". Set it to the code's language to highlight it.`,
      ]);
    });
  });

  it('should add a bottom margin class like the one Stache had', async () => {
    const result = await convertTemplate(stripIndent`
      <sky-code-block languageType="json" class="example" [code]="a" />
      <sky-code-block languageType="json" class="" [code]="b" />
      <sky-code-block
        languageType="json"
        class="sky-theme-margin-bottom-xl example"
        [code]="c"
      />
      <sky-code-block languageType="json" class=example [code]="d" />
      <sky-code-block languageType="json" class='{{ compact ? "compact" : "normal" }}' [code]="e" />
    `);

    expect(result).toEqual(stripIndent`
      ${todo()}
      <sky-code-block labelText="Code" languageType="json" class="example sky-theme-margin-bottom-xl" [code]="a" />
      ${todo()}
      <sky-code-block labelText="Code" languageType="json" class="sky-theme-margin-bottom-xl" [code]="b" />
      ${todo()}
      <sky-code-block labelText="Code"
        languageType="json"
        class="sky-theme-margin-bottom-xl example"
        [code]="c"
      />
      ${todo()}
      <sky-code-block labelText="Code" languageType="json" class="example sky-theme-margin-bottom-xl" [code]="d" />
      ${todo()}
      <sky-code-block labelText="Code" languageType="json" class='{{ compact ? "compact" : "normal" }} sky-theme-margin-bottom-xl' [code]="e" />
    `);
  });

  describe('code', () => {
    it('should move content from an external template to properties of its component', async () => {
      const tree = await setup({
        'src/app/foo.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [SkyCodeBlockModule],
            templateUrl: './foo.component.html',
          })
          export class FooComponent {
            protected readonly codeBlock = 'existing';
          }
        `,
        // Not a tagged template, which would keep the backslash escapes.
        'src/app/foo.component.html': [
          '<sky-code-block languageType="html" ngPreserveWhitespaces>',
          '  &lt;sky-box&gt;',
          '    `tick` ${value} C:\\path',
          '  &lt;/sky-box&gt;',
          '</sky-code-block>',
          '<sky-code-block languageType="json">[1, 2]</sky-code-block>',
        ].join('\n'),
      });

      const result = await convert(tree);

      expect(result.readText('src/app/foo.component.html')).toEqual(
        [
          todo(),
          '<sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" [code]="codeBlock2" languageType="html"></sky-code-block>',
          todo(),
          '<sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" [code]="codeBlock3" languageType="json"></sky-code-block>',
        ].join('\n'),
      );
      expect(result.readText('src/app/foo.component.ts')).toContain(
        [
          'export class FooComponent {',
          '  protected readonly codeBlock2 = `',
          '  <sky-box>',
          '    \\`tick\\` \\${value} C:\\\\path',
          '  </sky-box>',
          '`;',
          '',
          '  protected readonly codeBlock3 = `[1, 2]`;',
          '',
          "protected readonly codeBlock = 'existing';",
        ].join('\n'),
      );
      expect(warnings).toEqual([]);
    });

    it('should move content whose only interpolations are string literals', async () => {
      const tree = await setup({
        'src/app/foo.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [SkyCodeBlockModule],
            templateUrl: './foo.component.html',
          })
          export class FooComponent {}
        `,
        'src/app/foo.component.html': [
          `<sky-code-block languageType="json">{{ '{' }} "a": 1 {{ "}" }}</sky-code-block>`,
          // Escapes an interpolation, which Stache showed as text.
          `<sky-code-block languageType="html">{{ '{' }}{{ '{' }} value {{ '}' }}{{ '}' }}</sky-code-block>`,
        ].join('\n'),
      });

      const result = await convert(tree);

      expect(result.readText('src/app/foo.component.html')).toEqual(
        [
          todo(),
          '<sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" [code]="codeBlock" languageType="json"></sky-code-block>',
          todo(),
          '<sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" [code]="codeBlock2" languageType="html"></sky-code-block>',
        ].join('\n'),
      );
      const content = result.readText('src/app/foo.component.ts');
      expect(content).toContain('protected readonly codeBlock = `{ "a": 1 }`;');
      expect(content).toContain(
        'protected readonly codeBlock2 = `{{ value }}`;',
      );
      expect(warnings).toEqual([]);
    });

    it('should move content from an inline template to a property of its component', async () => {
      const tree = await setup({
        'src/app/foo.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [SkyCodeBlockModule],
            template: '<sky-code-block languageType="bash">npm install</sky-code-block>',
          })
          export class FooComponent {}
        `,
      });

      const result = await convert(tree);

      const content = result.readText('src/app/foo.component.ts');

      expect(content).toContain(
        `template: '${todo()} <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" [code]="codeBlock" languageType="bash"></sky-code-block>',`,
      );
      expect(content).toContain(
        'export class FooComponent {\n  protected readonly codeBlock = `npm install`;\n}',
      );
    });

    it('should move text from a single pre element', async () => {
      const tree = await setup({
        'src/app/foo.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [SkyCodeBlockModule],
            templateUrl: './foo.component.html',
          })
          export class FooComponent {}
        `,
        'src/app/foo.component.html': stripIndent`
          <sky-code-block languageType="http">
            <pre>
          GET /constituents?limit=50&amp;offset=50
            </pre>
          </sky-code-block>
        `,
      });

      const result = await convert(tree);

      expect(result.readText('src/app/foo.component.html')).toEqual(
        `${todo()}\n<sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" [code]="codeBlock" languageType="http"></sky-code-block>`,
      );
      // Like a browser, parse5 drops the line break that starts a `<pre>`.
      expect(result.readText('src/app/foo.component.ts')).toContain(
        'protected readonly codeBlock = `GET /constituents?limit=50&offset=50\n  `;',
      );
      expect(warnings).toEqual([]);
    });

    it('should remove content that a static code took precedence over', async () => {
      await expect(
        convertTemplate(
          '<sky-code-block languageType="json" code="[1]" ngPreserveWhitespaces>ignored</sky-code-block>',
        ),
      ).resolves.toEqual(
        `${todo()}${EOL}<sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="json" code="[1]"></sky-code-block>`,
      );
      expect(warnings).toEqual([]);
    });

    it.each(['[code]="a"', 'code="{{ a }}"'])(
      'should warn about content next to %s, which Stache showed when code was empty',
      async (code) => {
        const template = `<sky-code-block languageType="json" ${code}>fallback</sky-code-block>`;

        await expect(convertTemplate(template)).resolves.toEqual(
          template.replace(
            '<sky-code-block',
            `${todo()}${EOL}<sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code"`,
          ),
        );
        expect(warnings).toEqual([
          `"/src/app/foo.component.html:1" binds "code" and has content, which Stache showed when "code" was empty. "SkyCodeBlock" ignores content, so move it into the bound value if it's still needed, then remove it.`,
        ]);
      },
    );

    it('should move content next to an empty static code, which Stache showed instead', async () => {
      const tree = await setup({
        'src/app/foo.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [SkyCodeBlockModule],
            templateUrl: './foo.component.html',
          })
          export class FooComponent {}
        `,
        'src/app/foo.component.html': stripIndent`
          <sky-code-block languageType="json" code="">[1]</sky-code-block>
          <sky-code-block languageType="json" code=""></sky-code-block>
        `,
      });

      const result = await convert(tree);

      expect(result.readText('src/app/foo.component.html')).toEqual(stripIndent`
        ${todo()}
        <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="json" [code]="codeBlock"></sky-code-block>
        ${todo()}
        <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="json" code=""></sky-code-block>
      `);
      expect(result.readText('src/app/foo.component.ts')).toContain(
        'protected readonly codeBlock = `[1]`;',
      );
      expect(warnings).toEqual([
        `"/src/app/foo.component.html:2" has no code, which "SkyCodeBlock" requires, so "code" was set to "". Set its code or remove it.`,
      ]);
    });

    it('should not name a property after a quoted or escaped member, a constructor parameter or a template variable', async () => {
      const tree = await setup({
        'src/app/foo.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [SkyCodeBlockModule],
            templateUrl: './foo.component.html',
          })
          export class FooComponent {
            protected readonly 'codeBlock3' = 'existing';
            protected readonly 'code\u0042lock4' = 'escaped';
            protected readonly ['computed'] = 1;

            constructor(private codeBlock2: unknown) {}
          }
        `,
        'src/app/foo.component.html':
          '@for (codeBlock of items; track codeBlock) {<sky-code-block languageType="bash">npm i</sky-code-block>}',
      });

      const result = await convert(tree);

      expect(result.readText('src/app/foo.component.html')).toContain(
        '[code]="codeBlock5"',
      );
      expect(result.readText('src/app/foo.component.ts')).toContain(
        'protected readonly codeBlock5 = `npm i`;',
      );
    });

    it('should use the line endings of the component file', async () => {
      const tree = await setup({
        'src/app/foo.component.ts': [
          "import { Component } from '@angular/core';",
          `import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';`,
          '',
          '@Component({',
          "  selector: 'app-foo',",
          '  imports: [SkyCodeBlockModule],',
          "  templateUrl: './foo.component.html',",
          '})',
          'export class FooComponent {}',
          '',
        ].join('\r\n'),
        'src/app/foo.component.html':
          '<sky-code-block languageType="bash">npm i\r\nnpm test</sky-code-block>',
      });

      const result = await convert(tree);

      expect(result.readText('src/app/foo.component.ts')).toContain(
        'export class FooComponent {\r\n  protected readonly codeBlock = `npm i\r\nnpm test`;\r\n}',
      );
    });

    it('should warn about a literal interpolation with an escape, which Angular decodes', async () => {
      // A plain string, since `stripIndent` keeps raw backslashes.
      const template = `<sky-code-block languageType="json">{{ '${String.fromCharCode(92)}u007b' }}</sky-code-block>`;

      await expect(convertTemplate(template)).resolves.toEqual(
        template.replace(
          '<sky-code-block',
          `${todo()}${EOL}<sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code"`,
        ),
      );
      expect(warnings).toEqual([
        `"/src/app/foo.component.html:1" has content with bindings or elements, which this schematic can't move to the "code" input that "SkyCodeBlock" requires. Move the code to a property and bind it to "code" manually.`,
      ]);
    });

    it('should warn about content with bindings or elements and leave it alone', async () => {
      const result = await convertTemplate(stripIndent`
        <sky-code-block languageType="json">{{ value }}</sky-code-block>
        <sky-code-block languageType="json"><pre><b>bold</b></pre></sky-code-block>
        <sky-code-block languageType="json"><b>bold</b></sky-code-block>
      `);

      expect(result).toEqual(stripIndent`
        ${todo()}
        <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="json">{{ value }}</sky-code-block>
        ${todo()}
        <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="json"><pre><b>bold</b></pre></sky-code-block>
        ${todo()}
        <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="json"><b>bold</b></sky-code-block>
      `);
      expect(warnings).toEqual(
        [1, 2, 3].map(
          (line) =>
            `"/src/app/foo.component.html:${line}" has content with bindings or elements, which this schematic can't move to the "code" input that "SkyCodeBlock" requires. Move the code to a property and bind it to "code" manually.`,
        ),
      );
    });

    it('should set code to an empty string for a code block with no code', async () => {
      const result = await convertTemplate(stripIndent`
        <sky-code-block languageType="json"></sky-code-block>
        <sky-code-block languageType="json" />
      `);

      expect(result).toEqual(stripIndent`
        ${todo()}
        <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" code="" languageType="json"></sky-code-block>
        ${todo()}
        <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" code="" languageType="json" />
      `);
      expect(warnings).toEqual(
        [1, 2].map(
          (line) =>
            `"/src/app/foo.component.html:${line}" has no code, which "SkyCodeBlock" requires, so "code" was set to "". Set its code or remove it.`,
        ),
      );
    });

    it('should warn about content in a template that no single component uses', async () => {
      const tree = await setup({
        'src/app/foo.ts': stripIndents`
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          export const IMPORTS = [SkyCodeBlockModule];
        `,
        'src/app/orphan.html':
          '<sky-code-block languageType="json">[1, 2]</sky-code-block>',
      });

      const result = await convert(tree);

      expect(result.readText('src/app/orphan.html')).toEqual(
        `${todo()}${EOL}<sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="json">[1, 2]</sky-code-block>`,
      );
      expect(warnings).toEqual([
        `"/src/app/orphan.html:1" has content to move to the "code" input that "SkyCodeBlock" requires, but no single component uses this template. Move the code to a property and bind it to "code" manually.`,
      ]);
    });
  });

  it.each([
    ['an interpolated', 'hideCopyToClipboard="{{ hidden }}"'],
    ['bound text in a', `[hideCopyToClipboard]="'false'"`],
    ['parenthesized bound text in a', `[hideCopyToClipboard]="('false')"`],
  ])(
    'should warn about %s boolean input and leave it alone',
    async (_description, attribute) => {
      const template = `<sky-code-block languageType="json" fileName="a.json" ${attribute} [code]="a" />`;

      await expect(convertTemplate(template)).resolves.toEqual(
        template
          .replace(
            '<sky-code-block',
            '<sky-code-block class="sky-theme-margin-bottom-xl"',
          )
          .replace('fileName', 'labelText'),
      );
      expect(warnings).toEqual([
        `"/src/app/foo.component.html:1" sets "hideCopyToClipboard" to text, which Stache read as true even when it was "false". Replace it with a "[copyButtonHidden]" binding to a boolean.`,
      ]);
    },
  );

  it('should keep how Stache read hideCopyToClipboard under its new name', async () => {
    const result = await convertTemplate(stripIndent`
      <sky-code-block languageType="json" fileName="a.json" hideCopyToClipboard [code]="a" />
      <sky-code-block
        languageType="json"
        fileName="c.json"
        hideCopyToClipboard="false"
        [code]="c"
      />
      <sky-code-block languageType="json" fileName="d.json" [hideCopyToClipboard]="hidden" [code]="d" />
      <sky-code-block languageType="json" fileName="e.json" hideCopyToClipboard="true" [code]="e" />
    `);

    expect(warnings).toEqual([]);
    expect(result).toEqual(stripIndent`
      <sky-code-block class="sky-theme-margin-bottom-xl" languageType="json" labelText="a.json" [code]="a" />
      <sky-code-block class="sky-theme-margin-bottom-xl"
        languageType="json"
        labelText="c.json"
        copyButtonHidden
        [code]="c"
      />
      <sky-code-block class="sky-theme-margin-bottom-xl" languageType="json" labelText="d.json" [copyButtonHidden]="hidden" [code]="d" />
      <sky-code-block class="sky-theme-margin-bottom-xl" languageType="json" labelText="e.json" copyButtonHidden="true" [code]="e" />
    `);
  });

  it('should remove hideHeader, since the header always shows', async () => {
    const result = await convertTemplate(stripIndent`
      <sky-code-block languageType="json" fileName="a.json" hideHeader [code]="a" />
      <sky-code-block
        languageType="json"
        fileName="b.json"
        hideHeader="true"
        [code]="b"
      />
      <sky-code-block languageType="json" fileName="c.json" hideHeader="{{ hidden }}" [code]="c" />
      <sky-code-block languageType="json" fileName="d.json" [hideHeader]="'compact' === mode" [code]="d" />
    `);

    expect(warnings).toEqual([]);
    expect(result).toEqual(stripIndent`
      <sky-code-block class="sky-theme-margin-bottom-xl" languageType="json" labelText="a.json" [code]="a" />
      <sky-code-block class="sky-theme-margin-bottom-xl"
        languageType="json"
        labelText="b.json"
        [code]="b"
      />
      <sky-code-block class="sky-theme-margin-bottom-xl" languageType="json" labelText="c.json" [code]="c" />
      <sky-code-block class="sky-theme-margin-bottom-xl" languageType="json" labelText="d.json" [code]="d" />
    `);
  });

  describe('labelText', () => {
    it('should rename a static, interpolated or bound fileName to labelText', async () => {
      const result = await convertTemplate(stripIndent`
        <sky-code-block languageType="json" fileName="a.json" [code]="a" />
        <sky-code-block languageType="json" fileName="{{ name }}.json" [code]="b" />
        <sky-code-block languageType="json" [fileName]="name" [code]="c" />
      `);

      expect(warnings).toEqual([]);
      expect(result).toEqual(stripIndent`
        <sky-code-block class="sky-theme-margin-bottom-xl" languageType="json" labelText="a.json" [code]="a" />
        <sky-code-block class="sky-theme-margin-bottom-xl" languageType="json" labelText="{{ name }}.json" [code]="b" />
        <sky-code-block class="sky-theme-margin-bottom-xl" languageType="json" [labelText]="name" [code]="c" />
      `);
    });

    it('should set a missing or blank fileName to a placeholder label with a TODO above the code block', async () => {
      const result = await convertTemplate(stripIndent`
        <div>
          <sky-code-block languageType="json" [code]="a" />
          <p>Text</p> <sky-code-block languageType="json" fileName=" " [code]="b" />
        </div>
      `);

      expect(warnings).toEqual([]);
      expect(result).toEqual(stripIndent`
        <div>
          ${todo()}
          <sky-code-block class="sky-theme-margin-bottom-xl" labelText="Code" languageType="json" [code]="a" />
          <p>Text</p> ${todo()}
        <sky-code-block class="sky-theme-margin-bottom-xl" languageType="json" labelText="Code" [code]="b" />
        </div>
      `);
    });
  });

  it('should warn about an aliased import and change nothing', async () => {
    const content = stripIndents`
      import { SkyCodeBlockModule as StacheCodeBlock } from '${STACHE_PACKAGE}';

      export const IMPORTS = [StacheCodeBlock];
    `;
    const tree = await setup({
      'src/app/aliased.ts': content,
      'src/app/foo.ts': stripIndents`
        import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

        export const IMPORTS = [SkyCodeBlockModule];
      `,
      'src/app/foo.component.html': '<sky-code-block>foo</sky-code-block>',
    });
    const packageJson = tree.readText('package.json');

    const result = await convert(tree);

    expect(result.readText('src/app/aliased.ts')).toEqual(content);
    expect(result.readText('src/app/foo.component.html')).toEqual(
      '<sky-code-block>foo</sky-code-block>',
    );
    expect(result.readText('package.json')).toEqual(packageJson);
    expect(warnings).toEqual([
      `"/src/app/aliased.ts" uses "SkyCodeBlockModule" from "${STACHE_PACKAGE}" through an alias, a namespace import or a re-export, which this schematic does not convert, so no files were changed. Import it by name instead, then run this schematic again.`,
    ]);
  });

  it('should warn about a namespace import and a re-export', async () => {
    const namespaceContent = stripIndents`
      import * as stache from '${STACHE_PACKAGE}';

      export const IMPORTS = [stache.SkyCodeBlockModule];
    `;
    const tree = await setup({
      'src/app/namespace.ts': namespaceContent,
      'src/app/barrel/index.ts': `export * from '${STACHE_PACKAGE}';`,
    });

    const result = await convert(tree);

    expect(result.readText('src/app/namespace.ts')).toEqual(namespaceContent);
    expect(warnings).toEqual(
      ['/src/app/namespace.ts', '/src/app/barrel/index.ts'].map(
        (filePath) =>
          `"${filePath}" uses "SkyCodeBlockModule" from "${STACHE_PACKAGE}" through an alias, a namespace import or a re-export, which this schematic does not convert, so no files were changed. Import it by name instead, then run this schematic again.`,
      ),
    );
  });

  it.each([
    [
      'a named',
      'named',
      `import { SkyCodeBlock } from '@skyux/code';`,
      'SkyCodeBlock',
    ],
    [
      'a namespace',
      'namespace',
      `import * as skyCode from '@skyux/code';`,
      'skyCode.SkyCodeBlock',
    ],
  ])(
    'should warn and change nothing when the project already uses SkyCodeBlock through %s import',
    async (_description, folder, importStatement, reference) => {
      const barPath = `src/app/${folder}/bar.component.ts`;
      const tree = await setup({
        'src/app/foo.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [SkyCodeBlockModule],
            template: '<sky-code-block hideHeader>foo</sky-code-block>',
          })
          export class FooComponent {}
        `,
        [barPath]: stripIndents`
          import { Component } from '@angular/core';
          ${importStatement}

          @Component({
            selector: 'app-bar',
            imports: [${reference}],
            template: '<sky-code-block labelText="Example" languageType="json" code="foo" />',
          })
          export class BarComponent {}
        `,
      });
      const fooContent = tree.readText('src/app/foo.component.ts');
      const barContent = tree.readText(barPath);

      const result = await convert(tree);

      expect(result.readText('src/app/foo.component.ts')).toEqual(fooContent);
      expect(result.readText(barPath)).toEqual(barContent);
      expect(warnings).toEqual([
        `"/${barPath}" already uses "SkyCodeBlock" from "@skyux/code", and this schematic can't tell its code blocks from Stache's, so no files were changed. Convert the remaining Stache code blocks manually.`,
      ]);
    },
  );

  describe("Stache's clipboard package, which Stache's code block peers on", () => {
    const CLIPBOARD_PACKAGE = '@blackbaud/skyux-lib-clipboard';
    const codeBlockComponent = stripIndents`
      import { Component } from '@angular/core';
      import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

      @Component({
        selector: 'app-foo',
        imports: [SkyCodeBlockModule],
        template: '<sky-code-block languageType="json" fileName="a.json" [code]="code" />',
      })
      export class FooComponent {}
    `;
    const dependencies = {
      [STACHE_PACKAGE]: '14.0.0',
      [CLIPBOARD_PACKAGE]: '14.0.0',
    };

    it('should be removed when nothing imports it', async () => {
      const result = await convert(
        await setup(
          { 'src/app/foo.component.ts': codeBlockComponent },
          dependencies,
        ),
      );

      expect(getDependencies(result)[CLIPBOARD_PACKAGE]).toBeUndefined();
    });

    it('should be removed when only unused code block modules are removed', async () => {
      const result = await convert(
        await setup(
          {
            'src/app/plain.component.ts': stripIndents`
              import { Component } from '@angular/core';
              import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

              @Component({
                selector: 'app-plain',
                imports: [SkyCodeBlockModule],
                template: '<p>No code</p>',
              })
              export class PlainComponent {}
            `,
          },
          dependencies,
        ),
      );

      expect(getDependencies(result)[CLIPBOARD_PACKAGE]).toBeUndefined();
    });

    it('should stay while something imports it', async () => {
      const result = await convert(
        await setup(
          {
            'src/app/foo.component.ts': codeBlockComponent,
            'src/app/bar.module.ts': stripIndents`
              import { NgModule } from '@angular/core';
              import { SkyClipboardModule } from '${CLIPBOARD_PACKAGE}';

              @NgModule({ imports: [SkyClipboardModule] })
              export class BarModule {}
            `,
          },
          dependencies,
        ),
      );

      expect(getDependencies(result)[CLIPBOARD_PACKAGE]).toEqual('14.0.0');
    });

    it("should stay while Stache's code block package is still used", async () => {
      const result = await convert(
        await setup(
          {
            'src/app/foo.component.ts': codeBlockComponent,
            'src/app/bar.module.ts': stripIndents`
              import { NgModule } from '@angular/core';
              import { SkyCodeModule } from '${STACHE_PACKAGE}';

              @NgModule({ exports: [SkyCodeModule] })
              export class BarModule {}
            `,
          },
          dependencies,
        ),
      );

      const remainingDependencies = getDependencies(result);
      expect(remainingDependencies[STACHE_PACKAGE]).toEqual('14.0.0');
      expect(remainingDependencies[CLIPBOARD_PACKAGE]).toEqual('14.0.0');
    });
  });

  it('should keep an existing @skyux/code version', async () => {
    const tree = await setup(
      {
        'src/app/foo.ts': stripIndents`
          import { SkyCodeBlockModule } from '${STACHE_PACKAGE}';

          export const IMPORTS = [SkyCodeBlockModule];
        `,
      },
      { [STACHE_PACKAGE]: '14.0.0', '@skyux/code': '15.15.0' },
    );

    const result = await convert(tree);

    expect(result.readText('src/app/foo.ts')).toEqual(stripIndents`
      import { SkyCodeBlock } from '@skyux/code';

      export const IMPORTS = [SkyCodeBlock];
    `);
    expect(getDependencies(result)['@skyux/code']).toEqual('15.15.0');
  });

  it('should produce the same result when run twice', async () => {
    const tree = await setup({
      'src/app/foo.component.ts': stripIndents`
        import { Component } from '@angular/core';
        import { SkyCodeBlockModule, SkyCodeModule } from '${STACHE_PACKAGE}';

        @Component({
          selector: 'app-foo',
          imports: [SkyCodeBlockModule, SkyCodeModule],
          templateUrl: './foo.component.html',
        })
        export class FooComponent {}
      `,
      'src/app/foo.component.html':
        '<sky-code-block hideHeader="false">foo</sky-code-block>',
    });

    const once = await convert(tree);
    const onceTemplate = once.readText('src/app/foo.component.html');
    const oncePackageJson = once.readText('package.json');

    const twice = await convert(once);

    expect(onceTemplate).toEqual(
      `${todo()}${EOL}<sky-code-block languageType="plaintext" class="sky-theme-margin-bottom-xl" labelText="Code" [code]="codeBlock"></sky-code-block>`,
    );
    expect(twice.readText('src/app/foo.component.html')).toEqual(onceTemplate);
    expect(twice.readText('src/app/foo.component.ts')).toEqual(
      once.readText('src/app/foo.component.ts'),
    );
    expect(twice.readText('package.json')).toEqual(oncePackageJson);
  });

  it('should not change a project without Stache code block usage', async () => {
    const tree = await setup(
      {
        'src/app/foo.component.ts': stripIndents`
          import { Component } from '@angular/core';
          import { SkyCodeModule } from '${STACHE_PACKAGE}';

          @Component({
            selector: 'app-foo',
            imports: [SkyCodeModule],
            template: '<sky-code>foo</sky-code>',
          })
          export class FooComponent {}
        `,
        'src/app/bar.component.html': '<sky-code-block>foo</sky-code-block>',
        'src/app/types.d.ts': `export declare const SkyCodeBlockModule: unknown;`,
      },
      {},
    );
    const fooContent = tree.readText('src/app/foo.component.ts');
    const packageJson = tree.readText('package.json');

    const result = await convert(tree);

    expect(result.readText('src/app/foo.component.ts')).toEqual(fooContent);
    expect(result.readText('src/app/bar.component.html')).toEqual(
      '<sky-code-block>foo</sky-code-block>',
    );
    expect(result.readText('package.json')).toEqual(packageJson);
  });
});
