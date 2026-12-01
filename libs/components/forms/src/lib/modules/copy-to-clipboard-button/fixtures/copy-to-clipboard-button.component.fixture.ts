import { Component, signal } from '@angular/core';

import { SkyCopyToClipboardButton } from '../copy-to-clipboard-button';

@Component({
  selector: 'sky-copy-to-clipboard-button-fixture',
  template: `
    <sky-copy-to-clipboard-button
      [copyText]="copyText()"
      [labelText]="labelText()"
    />
  `,
  imports: [SkyCopyToClipboardButton],
})
export class CopyToClipboardButtonFixtureComponent {
  public readonly copyText = signal(
    'https://www.example.com/events/annual-gala',
  );
  public readonly labelText = signal<string | undefined>(undefined);
}
