import { Component, signal } from '@angular/core';

import { SkyCopyToClipboard } from '../copy-to-clipboard';

@Component({
  selector: 'sky-copy-to-clipboard-fixture',
  template: `
    <sky-copy-to-clipboard
      [buttonStyle]="buttonStyle()"
      [copyText]="copyText()"
      [labelText]="labelText()"
    />
  `,
  imports: [SkyCopyToClipboard],
})
export class CopyToClipboardFixtureComponent {
  public readonly buttonStyle = signal<'default' | 'icon-borderless'>(
    'icon-borderless',
  );
  public readonly copyText = signal(
    'https://www.example.com/events/annual-gala',
  );
  public readonly labelText = signal<string | undefined>(undefined);
}
