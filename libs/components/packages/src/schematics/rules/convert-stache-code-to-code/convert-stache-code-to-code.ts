import { Rule, Tree, chain, noop } from '@angular-devkit/schematics';

import {
  ensurePeersInstalled,
  removeUnusedPackageDependency,
  swapPackageDependency,
} from '../../utility/dependencies';
import { logOnce } from '../../utility/log-once';
import { findClassImports } from '../../utility/typescript/find-class-imports';
import { isModuleUsedByFile } from '../../utility/typescript/is-module-used-by-file';
import { parseSourceFile } from '../../utility/typescript/ng-ast';
import { removeClassReference } from '../../utility/typescript/remove-class-reference';
import { swapModuleForStandalone } from '../../utility/typescript/swap-module-for-standalone';

const STACHE_PACKAGE = '@blackbaud/skyux-lib-code-block';
const STACHE_CLASS_NAME = 'SkyCodeModule';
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
const SKYUX_CLASS_NAME = 'SkyCode';
const SKYUX_TAG = 'sky-code';

/**
 * Swaps the file's `SkyCodeModule` from Stache for `SkyCode`. A file whose
 * templates don't render `<sky-code>` has the unused module removed instead,
 * so it doesn't gain an unused `SkyCode` import.
 */
function convertTypescriptFile(
  tree: Tree,
  filePath: string,
): 'swapped' | 'removed' {
  if (!isModuleUsedByFile(tree, filePath, [STACHE_CLASS_NAME], [SKYUX_TAG])) {
    const recorder = tree.beginUpdate(filePath);
    removeClassReference(
      recorder,
      parseSourceFile(tree, filePath),
      STACHE_CLASS_NAME,
      STACHE_PACKAGE,
    );
    tree.commitUpdate(recorder);

    return 'removed';
  }

  swapModuleForStandalone(
    tree,
    filePath,
    { className: STACHE_CLASS_NAME, packageName: STACHE_PACKAGE },
    { className: SKYUX_CLASS_NAME, packageName: SKYUX_PACKAGE },
  );

  return 'swapped';
}

/**
 * Replaces Stache's `SkyCodeModule` with SKY UX's standalone `SkyCode`. Both
 * use the `sky-code` selector, so templates are unchanged.
 */
export function convertStacheCodeToCode(projectPath: string): Rule {
  const results = new Set<string>();

  return chain([
    (tree, context): void => {
      const { filesToConvert, unconvertibleFiles } = findClassImports(
        tree,
        projectPath,
        STACHE_PACKAGE,
        [STACHE_CLASS_NAME],
      );

      // Converting the rest of such a file could leave a component with both
      // Stache's `sky-code` and `SkyCode` (NG0300).
      for (const filePath of unconvertibleFiles) {
        logOnce(
          context,
          'warn',
          `"${filePath}" uses "${STACHE_CLASS_NAME}" from "${STACHE_PACKAGE}" through an alias, a namespace import or a re-export, which this schematic does not convert. Replace it with "${SKYUX_CLASS_NAME}" from "${SKYUX_PACKAGE}" manually.`,
        );
      }

      for (const filePath of filesToConvert) {
        results.add(convertTypescriptFile(tree, filePath));
      }
    },
    async (tree): Promise<Rule | void> => {
      if (results.has('swapped')) {
        return chain([
          (await swapPackageDependency(
            tree,
            projectPath,
            STACHE_PACKAGE,
            SKYUX_PACKAGE,
          )) ?? noop(),
          ensurePeersInstalled(SKYUX_PACKAGE, SKYUX_PEERS),
        ]);
      }

      // Removing unused modules may leave nothing importing Stache, and
      // nothing needs `@skyux/code`.
      if (results.has('removed')) {
        await removeUnusedPackageDependency(tree, projectPath, STACHE_PACKAGE);
      }
    },
  ]);
}
