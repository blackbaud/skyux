import { Component } from '@angular/core';
import { SkyCode } from '@skyux/code';
import { SkyCopyToClipboard } from '@skyux/forms';

/**
 * @title Copy to clipboard as a borderless icon button
 */
@Component({
  selector: 'app-forms-copy-to-clipboard-borderless-icon-button-example',
  templateUrl: './example.html',
  imports: [SkyCode, SkyCopyToClipboard],
})
export class FormsCopyToClipboardBorderlessIconButtonExample {
  protected readonly eventUrl = 'https://www.example.com/events/annual-gala';
  protected readonly confirmationCode = 'GALA-2026-0412';
}
