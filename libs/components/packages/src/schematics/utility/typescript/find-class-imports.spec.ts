import { Tree } from '@angular-devkit/schematics';

import { findClassImports } from './find-class-imports';

describe('find-class-imports', () => {
  it('should sort files that import the classes into those to convert and those that cannot be converted', () => {
    const tree = Tree.empty();
    for (const [filePath, content] of Object.entries({
      '/src/named.ts': `import { OldModule } from '@old/pkg';`,
      '/src/aggregate.ts': `import { AggregateModule } from '@old/pkg';`,
      '/src/aliased.ts': `import { OldModule as Local } from '@old/pkg';`,
      '/src/re-export.ts': `export * from '@old/pkg';`,
      '/src/other-class.ts': `import { OtherModule } from '@old/pkg';`,
      '/src/other-package.ts': `import { OldModule } from '@other/pkg';`,
      '/src/types.d.ts': `import { OldModule } from '@old/pkg';`,
      '/src/template.html': `<!-- import { OldModule } from '@old/pkg'; -->`,
      '/outside/named.ts': `import { OldModule } from '@old/pkg';`,
    })) {
      tree.create(filePath, content);
    }

    expect(
      findClassImports(tree, '/src', '@old/pkg', [
        'OldModule',
        'AggregateModule',
      ]),
    ).toEqual({
      filesToConvert: ['/src/named.ts', '/src/aggregate.ts'],
      unconvertibleFiles: ['/src/aliased.ts', '/src/re-export.ts'],
    });
  });
});
