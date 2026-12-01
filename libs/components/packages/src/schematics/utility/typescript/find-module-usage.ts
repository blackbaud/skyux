import { Tree } from '@angular-devkit/schematics';

import { visitProjectFiles } from '../visit-project-files';

import { hasUnconvertibleUsage } from './has-unconvertible-usage';
import { isTypescriptFile } from './is-typescript-file';
import { isImportedFromPackage, parseSourceFile } from './ng-ast';

/**
 * Finds the project's templates that contain `<tagName`, and sorts its
 * TypeScript files that import one of `classNames` from `packageName` into
 * those a migration can convert and those that reach a class through an
 * alias, a namespace import or a re-export (see `hasUnconvertibleUsage`).
 */
export function findModuleUsage(
  tree: Tree,
  projectPath: string,
  packageName: string,
  classNames: string[],
  tagName: string,
): {
  templateFiles: string[];
  filesToConvert: string[];
  unconvertibleFiles: string[];
} {
  const templateFiles: string[] = [];
  const filesToConvert: string[] = [];
  const unconvertibleFiles: string[] = [];

  visitProjectFiles(tree, projectPath, (filePath) => {
    if (!isTypescriptFile(filePath) && !filePath.endsWith('.html')) {
      return;
    }

    const content = tree.readText(filePath);

    if (content.includes(`<${tagName}`)) {
      templateFiles.push(filePath);
    }

    // A wildcard re-export doesn't name a class, so look for the package.
    if (filePath.endsWith('.html') || !content.includes(packageName)) {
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

  return { templateFiles, filesToConvert, unconvertibleFiles };
}
