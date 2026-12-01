import { Rule, Tree, UpdateRecorder } from '@angular-devkit/schematics';
import { getWorkspace } from '@schematics/angular/utility/workspace';

import type { DefaultTreeAdapterTypes } from 'parse5';

import {
  ElementWithLocation,
  forEachTemplate,
  isParentNode,
  parseTemplate,
  removeAttribute,
} from '../../../utility/template';
import { visitProjectFiles } from '../../../utility/visit-project-files';

// parse5 lowercases attribute names.
const RETAIN_ATTRIBUTES = [
  'skytimepickerretaininvalidvalues',
  '[skytimepickerretaininvalidvalues]',
];

function isElement(
  node: DefaultTreeAdapterTypes.Node,
): node is ElementWithLocation {
  return 'tagName' in node;
}

function removeRetainAttributes(
  content: string,
  offset: number,
  recorder: UpdateRecorder,
): void {
  const nodeQueue: DefaultTreeAdapterTypes.Node[] = [parseTemplate(content)];

  while (nodeQueue.length) {
    const node = nodeQueue.shift() as DefaultTreeAdapterTypes.Node;

    if (isElement(node)) {
      node.attrs
        .filter((attr) => RETAIN_ATTRIBUTES.includes(attr.name))
        .forEach((attr) =>
          removeAttribute(recorder, content, offset, node, attr.name),
        );
    }

    if (isParentNode(node)) {
      nodeQueue.push(...node.childNodes);
    }
  }
}

async function updateSourceFiles(tree: Tree): Promise<void> {
  const workspace = await getWorkspace(tree);

  workspace.projects.forEach((project) => {
    visitProjectFiles(tree, project.sourceRoot || project.root, (filePath) => {
      if (filePath.endsWith('.html') || filePath.endsWith('.ts')) {
        const content = tree.readText(filePath);

        if (
          !content.toLowerCase().includes('skytimepickerretaininvalidvalues')
        ) {
          return;
        }

        const recorder = tree.beginUpdate(filePath);

        forEachTemplate(tree, filePath, (template, offset) =>
          removeRetainAttributes(template, offset, recorder),
        );

        tree.commitUpdate(recorder);
      }
    });
  });
}

/**
 * Remove the `skyTimepickerRetainInvalidValues` input from timepicker inputs
 * since retaining invalid values is now the default and only behavior.
 */
export default function (): Rule {
  return async (tree: Tree): Promise<void> => {
    await updateSourceFiles(tree);
  };
}
