import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  booleanAttribute,
  input,
} from '@angular/core';

/**
 * Used to wrap a content child `code` element.
 * @internal
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class.sky-margin-stacked-lg]': 'stacked()',
  },
  selector: 'sky-docs-code-snippet:not([code])',
  styleUrl: './code-snippet-wrapper.component.scss',
  template: `<pre><ng-content select="code" /></pre>`,
})
export class SkyDocsCodeSnippetWrapperComponent {
  public readonly stacked = input(false, { transform: booleanAttribute });
}
