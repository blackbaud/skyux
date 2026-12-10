import { Rule } from '@angular-devkit/schematics';

import { convertStacheCopyToClipboardToCopyToClipboard } from '../../rules/convert-stache-copy-to-clipboard-to-copy-to-clipboard/convert-stache-copy-to-clipboard-to-copy-to-clipboard';
import { getRequiredProject } from '../../utility/workspace';

import { Schema } from './schema';

/**
 * Converts Stache's `SkyClipboardModule` to SKY UX's `SkyCopyToClipboard`.
 */
export default function convertStacheCopyToClipboardToCopyToClipboardSchematic(
  options: Schema,
): Rule {
  return async (tree) => {
    const { project } = await getRequiredProject(tree, options.project);

    return convertStacheCopyToClipboardToCopyToClipboard(project.root);
  };
}
