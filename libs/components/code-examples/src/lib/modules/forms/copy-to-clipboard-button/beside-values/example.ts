import { Component } from '@angular/core';
import { SkyCode } from '@skyux/code';
import { SkyCopyToClipboardButton } from '@skyux/forms';

/**
 * @title Copy to clipboard buttons beside values
 */
@Component({
  selector: 'app-forms-copy-to-clipboard-button-beside-values-example',
  templateUrl: './example.html',
  imports: [SkyCode, SkyCopyToClipboardButton],
})
export class FormsCopyToClipboardButtonBesideValuesExample {
  protected readonly eventUrl = 'https://www.example.com/events/annual-gala';
  protected readonly confirmationCode = 'GALA-2026-0412';
}
