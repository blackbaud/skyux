import { Tree } from '@angular-devkit/schematics';

import { visitProjectFiles } from '../visit-project-files';

import { hasUnconvertibleUsage } from './has-unconvertible-usage';
import { isTypescriptSourceFile } from './is-typescript-source-file';
import { isImportedFromPackage, parseSourceFile } from './ng-ast';

/**
 * Sorts the project's TypeScript files that import one of `classNames` from
 * `packageName` into those a migration can convert and those that reach a
 * class through an alias, a namespace import or a re-export (see
 * `hasUnconvertibleUsage`).
 */
export function findClassImports(
  tree: Tree,
  projectPath: string,
  packageName: string,
  classNames: string[],
): { filesToConvert: string[]; unconvertibleFiles: string[] } {
  const filesToConvert: string[] = [];
  const unconvertibleFiles: string[] = [];

  visitProjectFiles(tree, projectPath, (filePath) => {
    // A wildcard re-export doesn't name a class, so look for the package.
    if (
      !isTypescriptSourceFile(filePath) ||
      !tree.readText(filePath).includes(packageName)
    ) {
      return;
    }

    const source = parseSourceFile(tree, filePath);

    if (hasUnconvertibleUsage(source, packageName, classNames)) {
      unconvertibleFiles.push(filePath);
    } else if (
      classNames.some((className) =>
        isImportedFromPackage(source, className, packageName),
      )
    ) {
      filesToConvert.push(filePath);
    }
  });

  return { filesToConvert, unconvertibleFiles };
}
