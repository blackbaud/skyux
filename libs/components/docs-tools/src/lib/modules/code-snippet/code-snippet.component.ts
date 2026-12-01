import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
} from '@angular/core';
import { SkyCodeBlock } from '@skyux/code';

import {
  CODE_BLOCK_LANGUAGE_TYPES,
  type SkyDocsCodeHighlightLanguage,
} from '../code-highlight/code-highlight-language';

/**
 * Highlights the provided code.
 * @internal
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.sky-margin-stacked-lg]': 'stacked()',
  },
  imports: [SkyCodeBlock],
  selector: 'sky-docs-code-snippet[code]',
  styles: `
    :host {
      display: block;
    }
  `,
  template: `
    <sky-code-block
      [code]="code()"
      [headerHidden]="hideToolbar()"
      [languageType]="languageTypes[language()]"
    />
  `,
})
export class SkyDocsCodeSnippetComponent {
  public readonly code = input.required<string>();
  public readonly language = input.required<SkyDocsCodeHighlightLanguage>();

  // Kept so templates that set it still compile; code blocks always have a
  // border.
  public readonly bordered = input(false, { transform: booleanAttribute });
  public readonly hideToolbar = input(false, { transform: booleanAttribute });
  public readonly stacked = input(false, { transform: booleanAttribute });

  protected readonly languageTypes = CODE_BLOCK_LANGUAGE_TYPES;
}
