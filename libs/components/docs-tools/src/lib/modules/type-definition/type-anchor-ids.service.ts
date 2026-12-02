import { Injectable, inject } from '@angular/core';
import { SkyAppWindowRef, SkyLogService } from '@skyux/core';

/**
 * Registers known type symbols with their corresponding anchor IDs.
 * @internal
 */
@Injectable()
export class SkyDocsTypeDefinitionAnchorIdsService {
  readonly #logSvc = inject(SkyLogService);
  readonly #windowRef = inject(SkyAppWindowRef);

  #anchorIds = new Map<string, string>();

  /**
   * @param anchorIds A collection of anchorIds, keyed by the definition's name.
   */
  public updateAnchorIds(anchorIds: Record<string, string>): void {
    this.#anchorIds = new Map(Object.entries(anchorIds));
  }

  public getAnchorId(typeName: string): string | undefined {
    return this.#anchorIds.get(typeName);
  }

  /**
   * Returns the URL of the type's definition on the current page, or logs an
   * error for an unregistered SKY UX type.
   * @param typeName The type name to link.
   * @param parsing The text that contains the type name, for the error message.
   */
  public getAnchorHref(typeName: string, parsing: string): string | undefined {
    const anchorId = this.getAnchorId(typeName);

    if (anchorId) {
      return (
        this.#windowRef.nativeWindow.location.href.split('#')[0] +
        `#${anchorId}`
      );
    }

    // Usually means the type's docsId isn't in this documentation group.
    if (typeName.startsWith('Sky')) {
      this.#logSvc.error(
        'The following type is referenced on the page but its docsId is not included in this documentation group. ' +
          `(parsing: "${parsing}")\n` +
          `[[ ${typeName} ]]`,
      );
    }

    return undefined;
  }
}
