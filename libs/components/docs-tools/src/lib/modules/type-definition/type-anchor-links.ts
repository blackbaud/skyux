import {
  Directive,
  ElementRef,
  afterRenderEffect,
  inject,
  input,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { SkyCodeBlock } from '@skyux/code';
import { SkyAppWindowRef, SkyLogService } from '@skyux/core';

import { SkyDocsTypeDefinitionAnchorIdsService } from './type-anchor-ids.service';

const WORD_REGEXP = /\w+/g;

/**
 * Links known type names in a code block's highlighted code to their
 * definitions. The code block only accepts plain text, so the links are added
 * after it renders.
 * @internal
 */
@Directive({
  selector: 'sky-code-block[skyDocsTypeAnchorLinks]',
})
export class SkyDocsTypeAnchorLinks {
  readonly #anchorSvc = inject(SkyDocsTypeDefinitionAnchorIdsService);
  readonly #codeBlock = inject(SkyCodeBlock);
  readonly #elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly #logSvc = inject(SkyLogService);
  readonly #queryParams = toSignal(inject(ActivatedRoute).queryParams);
  readonly #windowRef = inject(SkyAppWindowRef);

  /**
   * Type names to leave unlinked, such as the name of the type being defined.
   */
  public readonly skyDocsTypeAnchorLinks = input<string[]>([]);

  constructor() {
    afterRenderEffect(() => {
      // The code block replaces its markup when its code changes, and links
      // include the current URL, so both trigger a refresh.
      this.#codeBlock.code();
      this.#queryParams();

      this.#addLinks(this.skyDocsTypeAnchorLinks());
    });
  }

  #addLinks(ignore: string[]): void {
    // Only the highlighted code, which Angular doesn't manage.
    for (const code of this.#elementRef.nativeElement.querySelectorAll(
      'code',
    )) {
      // Unwraps existing links so their URLs are rebuilt.
      for (const link of code.querySelectorAll('a.sky-docs-codespan-anchor')) {
        link.replaceWith(link.textContent);
      }

      code.normalize();

      const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
      const textNodes: Text[] = [];

      while (walker.nextNode()) {
        textNodes.push(walker.currentNode as Text);
      }

      for (const textNode of textNodes) {
        this.#linkTypes(textNode, ignore);
      }
    }
  }

  #linkTypes(textNode: Text, ignore: string[]): void {
    const text = textNode.data;
    const fragment = document.createDocumentFragment();
    let lastIndex = 0;

    for (const match of text.matchAll(WORD_REGEXP)) {
      const typeName = match[0];

      if (ignore.includes(typeName)) {
        continue;
      }

      const anchorId = this.#anchorSvc.getAnchorId(typeName);

      if (!anchorId) {
        // Usually means the type's docsId isn't in this documentation group.
        if (typeName.startsWith('Sky')) {
          this.#logSvc.error(
            'The following type is referenced on the page but its docsId is not included in this documentation group. ' +
              `(parsing: "${text}")\n` +
              `[[ ${typeName} ]]`,
          );
        }

        continue;
      }

      const link = document.createElement('a');
      link.className = 'sky-docs-codespan-anchor';
      link.href =
        this.#windowRef.nativeWindow.location.href.split('#')[0] +
        `#${anchorId}`;
      link.textContent = typeName;

      fragment.append(text.slice(lastIndex, match.index), link);
      lastIndex = match.index + typeName.length;
    }

    if (lastIndex > 0) {
      fragment.append(text.slice(lastIndex));
      textNode.replaceWith(fragment);
    }
  }
}
