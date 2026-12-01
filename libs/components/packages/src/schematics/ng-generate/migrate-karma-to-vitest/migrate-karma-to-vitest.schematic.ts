import { chain, Rule, Tree } from '@angular-devkit/schematics';
import {
  NodePackageInstallTask,
  RunSchematicTask,
} from '@angular-devkit/schematics/tasks';
import {
  addPackageJsonDependency,
  getPackageJsonDependency,
  NodeDependencyType,
  removePackageJsonDependency,
} from '@schematics/angular/utility/dependencies';
import { getWorkspace } from '@schematics/angular/utility/workspace';
import ts from 'typescript';
import { VERSION as SKYUX_VERSION } from '../../../version';
import { isPackageUsed } from '../../utility/dependencies';
import { combineImports } from '../../utility/typescript/combine-imports';
import { isTypescriptSourceFile } from '../../utility/typescript/is-typescript-source-file';
import { parseSourceFile } from '../../utility/typescript/ng-ast';
import { removeImport } from '../../utility/typescript/remove-import';
import { swapImportedClass } from '../../utility/typescript/swap-imported-class';
import { visitProjectFiles } from '../../utility/visit-project-files';

const DEPRECATED_PACKAGE = '@skyux-sdk/testing';
const SUPPORTED_PACKAGE = '@skyux-sdk/vitest';

// The async matchers `@skyux-sdk/testing` registers, which `@skyux-sdk/vitest`
// supports on `expect`.
const SKY_ASYNC_MATCHERS = [
  'toBeAccessible',
  'toEqualLibResourceText',
  'toEqualResourceText',
  'toHaveLibResourceText',
  'toHaveResourceText',
  'toMatchLibResourceTemplate',
  'toMatchResourceTemplate',
];

/**
 * Returns the matcher called on an `expectAsync(...)` call, skipping `.not`,
 * or an empty string when the call isn't followed by a matcher, e.g. when it
 * is assigned to a variable.
 */
function getMatcherName(node: ts.Identifier): string {
  let access = node.parent.parent;

  if (ts.isPropertyAccessExpression(access) && access.name.text === 'not') {
    access = access.parent;
  }

  return ts.isPropertyAccessExpression(access) ? access.name.text : '';
}

/**
 * This schematic installs the @skyux-sdk/vitest matchers library, replacing our
 * @skyux-sdk/testing jasmine matchers library when it is installed. This
 * schematic assumes the `migrate-sdk-testing-imports` migration ran during the
 * v15 update.
 */
export default function migrateKarmaToVitest(): Rule {
  return (tree, context) => {
    if (getPackageJsonDependency(tree, SUPPORTED_PACKAGE)) {
      context.logger.warn(
        `Dependency '${SUPPORTED_PACKAGE}' already installed. Skipping migration.`,
      );

      return;
    }

    // Vitest test setups require @skyux-sdk/vitest even when the workspace
    // never used the @skyux-sdk/testing matchers.
    if (!getPackageJsonDependency(tree, DEPRECATED_PACKAGE)) {
      return installSdkVitest();
    }

    return chain([
      migrateSdkTestingImports(),
      removeSdkTestingMatcherImports(),
      uninstallSdkTesting(),
      installSdkVitest(),
    ]);
  };
}

async function visitFilesImportingSdkTesting(
  tree: Tree,
  callback: (filePath: string) => void,
): Promise<void> {
  const workspace = await getWorkspace(tree);

  for (const project of workspace.projects.values()) {
    visitProjectFiles(tree, project.root, (filePath) => {
      if (
        isTypescriptSourceFile(filePath) &&
        tree.readText(filePath).includes(DEPRECATED_PACKAGE)
      ) {
        callback(filePath);
      }
    });
  }
}

function migrateSdkTestingImports(): Rule {
  return (tree): Promise<void> => {
    return visitFilesImportingSdkTesting(tree, (filePath) => {
      const swapRecorder = tree.beginUpdate(filePath);

      swapImportedClass(
        swapRecorder,
        filePath,
        parseSourceFile(tree, filePath),
        [
          {
            classNames: {
              SkyA11yAnalyzerConfig: 'SkyToBeAccessibleOptions',
              SkyToBeVisibleOptions: 'SkyToBeVisibleOptions',
            },
            moduleName: {
              old: DEPRECATED_PACKAGE,
              new: SUPPORTED_PACKAGE,
            },
          },
          // Vitest has no `expectAsync`; its `expect` handles both. The import
          // itself is dropped later since `expect` is a Vitest global.
          // Calls followed by any other matcher are left for Angular's
          // `refactor-jasmine-vitest` schematic, which only converts or flags
          // them on `expectAsync` calls.
          {
            classNames: {
              expectAsync: 'expect',
            },
            moduleName: DEPRECATED_PACKAGE,
            filter: (node): boolean => {
              const matcherName = getMatcherName(node);

              return !matcherName || SKY_ASYNC_MATCHERS.includes(matcherName);
            },
          },
        ],
      );

      tree.commitUpdate(swapRecorder);

      const combineRecorder = tree.beginUpdate(filePath);

      combineImports(
        combineRecorder,
        parseSourceFile(tree, filePath),
        SUPPORTED_PACKAGE,
      );

      tree.commitUpdate(combineRecorder);
    });
  };
}

function uninstallSdkTesting(): Rule {
  return async (tree, context) => {
    if (await isPackageUsed(tree, DEPRECATED_PACKAGE)) {
      context.logger.warn(
        `Dependency '${DEPRECATED_PACKAGE}' is still imported by the workspace and was not uninstalled.`,
      );

      return;
    }

    removePackageJsonDependency(tree, DEPRECATED_PACKAGE);
  };
}

function installSdkVitest(): Rule {
  return (tree, context) => {
    addPackageJsonDependency(tree, {
      type: NodeDependencyType.Dev,
      name: SUPPORTED_PACKAGE,
      version: `^${SKYUX_VERSION.full}`,
      overwrite: true,
    });

    // The package's `ng-add` can only run after the install task puts its
    // collection on disk.
    const installTaskId = context.addTask(new NodePackageInstallTask());

    context.addTask(new RunSchematicTask(SUPPORTED_PACKAGE, 'ng-add', {}), [
      installTaskId,
    ]);
  };
}

function removeSdkTestingMatcherImports(): Rule {
  return (tree): Promise<void> => {
    return visitFilesImportingSdkTesting(tree, (filePath) => {
      const recorder = tree.beginUpdate(filePath);

      removeImport(recorder, parseSourceFile(tree, filePath), {
        classNames: ['expect', 'expectAsync'],
        moduleName: DEPRECATED_PACKAGE,
      });

      tree.commitUpdate(recorder);
    });
  };
}
