import { Component, signal } from '@angular/core';

import { SkyCodeBlock } from '../code-block';
import { SkyCodeBlockLanguageType } from '../code-block-language-type';

@Component({
  selector: 'sky-code-block-test',
  imports: [SkyCodeBlock],
  template: `
    <sky-code-block
      data-sky-id="code-block"
      [code]="code()"
      [fileName]="fileName()"
      [copyButtonHidden]="copyButtonHidden()"
      [headerHidden]="headerHidden()"
      [languageType]="languageType()"
    />
  `,
})
export class CodeBlockFixture {
  public readonly code = signal('');
  public readonly fileName = signal<string | undefined>(undefined);
  public readonly copyButtonHidden = signal(false);
  public readonly headerHidden = signal(false);
  public readonly languageType = signal<SkyCodeBlockLanguageType>('xml');
}
