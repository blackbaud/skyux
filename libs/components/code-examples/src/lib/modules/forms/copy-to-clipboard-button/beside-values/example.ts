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
  protected readonly authorizationUrl =
    'https://app.blackbaud.com/oauth/authorize';
  protected readonly clientId = 'cb273b14-cfa8-4420-b9aa-4952c4ce030a';
}
