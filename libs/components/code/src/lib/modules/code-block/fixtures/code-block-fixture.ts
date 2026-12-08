import { Component, signal } from '@angular/core';

import { SkyCodeBlock } from '../code-block';
import { SkyCodeBlockCopyButtonStyle } from '../code-block-copy-button-style';
import { SkyCodeBlockLanguageType } from '../code-block-language-type';

@Component({
  selector: 'sky-code-block-test',
  imports: [SkyCodeBlock],
  template: `
    <sky-code-block
      data-sky-id="code-block"
      [code]="code()"
      [copyButtonHidden]="copyButtonHidden()"
      [copyButtonStyle]="copyButtonStyle()"
      [labelText]="labelText()"
      [languageType]="languageType()"
    />
  `,
})
export class CodeBlockFixture {
  public readonly code = signal('');
  public readonly copyButtonHidden = signal(false);
  public readonly copyButtonStyle =
    signal<SkyCodeBlockCopyButtonStyle>('default');
  public readonly labelText = signal('example.ts');
  public readonly languageType = signal<SkyCodeBlockLanguageType>('xml');
}
