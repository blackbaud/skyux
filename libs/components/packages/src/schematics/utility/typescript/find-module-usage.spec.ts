import { Tree } from '@angular-devkit/schematics';

import { findModuleUsage } from './find-module-usage';

describe('find-module-usage', () => {
  function find(
    files: Record<string, string>,
  ): ReturnType<typeof findModuleUsage> {
    const tree = Tree.empty();
    for (const [filePath, content] of Object.entries(files)) {
      tree.create(filePath, content);
    }
    return findModuleUsage(
      tree,
      '/src',
      '@old/pkg',
      ['OldModule', 'AggregateModule'],
      'old-tag',
    );
  }

  it('should find templates that contain the tag', () => {
    expect(
      find({
        '/src/a.component.html': '<old-tag></old-tag>',
        '/src/b.component.ts': `const template = '<old-tag></old-tag>';`,
        '/src/c.component.html': '<other-tag></other-tag>',
        '/src/d.d.ts': `declare const template = '<old-tag></old-tag>';`,
        '/src/e.css': 'old-tag { display: block; } <old-tag',
        '/outside/f.component.html': '<old-tag></old-tag>',
      }).templateFiles,
    ).toEqual(['/src/a.component.html', '/src/b.component.ts']);
  });

  it('should sort files that use the classes into those to convert and those that cannot be converted', () => {
    expect(
      find({
        '/src/named.ts': `import { OldModule } from '@old/pkg';`,
        '/src/aggregate.ts': `import { AggregateModule } from '@old/pkg';`,
        '/src/aliased.ts': `import { OldModule as Local } from '@old/pkg';`,
        '/src/re-export.ts': `export * from '@old/pkg';`,
        '/src/other-class.ts': `import { OtherModule } from '@old/pkg';`,
        '/src/other-package.ts': `import { OldModule } from '@other/pkg';`,
        '/src/types.d.ts': `import { OldModule } from '@old/pkg';`,
        '/src/template.html': `<!-- import { OldModule } from '@old/pkg'; -->`,
      }),
    ).toEqual({
      templateFiles: [],
      filesToConvert: ['/src/named.ts', '/src/aggregate.ts'],
      unconvertibleFiles: ['/src/aliased.ts', '/src/re-export.ts'],
    });
  });
});
