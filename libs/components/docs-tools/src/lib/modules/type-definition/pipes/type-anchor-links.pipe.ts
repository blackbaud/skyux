import {
  ChangeDetectorRef,
  DestroyRef,
  Pipe,
  PipeTransform,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

import { SkyDocsTypeDefinitionAnchorIdsService } from '../type-anchor-ids.service';

const WORD_REGEXP = /\w+/g;

/**
 * For the given string, finds known tokens and wraps them in an anchor linking to the respective element ID.
 * @internal
 */
@Pipe({
  name: 'skyTypeAnchorLinks',
  pure: false,
})
export class SkyTypeAnchorLinksPipe implements PipeTransform {
  readonly #anchorSvc = inject(SkyDocsTypeDefinitionAnchorIdsService);

  constructor() {
    // Links include the current URL, so they're rebuilt when it changes.
    const changeDetector = inject(ChangeDetectorRef);

    inject(ActivatedRoute)
      .queryParams.pipe(takeUntilDestroyed(inject(DestroyRef)))
      .subscribe(() => changeDetector.markForCheck());
  }

  public transform(value: string, options?: { ignore: string[] }): string {
    return value?.replace(WORD_REGEXP, (maybeType) => {
      if (options?.ignore.includes(maybeType)) {
        return maybeType;
      }

      const href = this.#anchorSvc.getAnchorHref(maybeType, value);

      return href
        ? `<a class="sky-docs-codespan-anchor" href="${href}">${maybeType}</a>`
        : maybeType;
    });
  }
}
