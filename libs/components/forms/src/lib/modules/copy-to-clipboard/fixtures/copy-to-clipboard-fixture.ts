import { Component, signal } from '@angular/core';

import { SkyCopyToClipboard } from '../copy-to-clipboard';
import { SkyCopyToClipboardButtonStyle } from '../copy-to-clipboard-button-style';

@Component({
  selector: 'sky-copy-to-clipboard-fixture',
  template: `
    <span #textTarget> {{ text() }} </span>
    <input #inputTarget aria-label="Event link" [value]="text()" />
    <textarea #textareaTarget aria-label="Event details"></textarea>
    <sky-copy-to-clipboard
      [buttonStyle]="buttonStyle()"
      [copyTarget]="
        target() === 'input'
          ? inputTarget
          : target() === 'textarea'
            ? textareaTarget
            : textTarget
      "
      [copyTargetDescriptor]="copyTargetDescriptor()"
    />
  `,
  imports: [SkyCopyToClipboard],
})
export class CopyToClipboardFixture {
  public readonly buttonStyle =
    signal<SkyCopyToClipboardButtonStyle>('icon-borderless');
  public readonly copyTargetDescriptor = signal('event link');
  public readonly target = signal<'input' | 'text' | 'textarea'>('text');
  public readonly text = signal('https://www.example.com/events/annual-gala');
}
