import { Rule } from '@angular-devkit/schematics';

import { convertStacheCodeBlockToCodeBlock } from '../../rules/convert-stache-code-block-to-code-block/convert-stache-code-block-to-code-block';
import { getRequiredProject } from '../../utility/workspace';

import { Schema } from './schema';

/**
 * Converts Stache's `SkyCodeBlockModule` to SKY UX's `SkyCodeBlock`.
 */
export default function convertStacheCodeBlockToCodeBlockSchematic(
  options: Schema,
): Rule {
  return async (tree) => {
    const { project } = await getRequiredProject(tree, options.project);

    return convertStacheCodeBlockToCodeBlock(project.root);
  };
}
