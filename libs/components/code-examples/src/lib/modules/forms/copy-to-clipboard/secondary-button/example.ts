import { Component } from '@angular/core';
import { SkyCopyToClipboard } from '@skyux/forms';

/**
 * @title Copy to clipboard as a secondary button
 */
@Component({
  selector: 'app-forms-copy-to-clipboard-secondary-button-example',
  templateUrl: './example.html',
  imports: [SkyCopyToClipboard],
})
export class FormsCopyToClipboardSecondaryButtonExample {
  protected readonly eventUrl = 'https://www.example.com/events/annual-gala';
}
