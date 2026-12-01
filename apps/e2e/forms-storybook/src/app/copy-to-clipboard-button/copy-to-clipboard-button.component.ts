import { Component } from '@angular/core';
import { SkyCode } from '@skyux/code';
import { SkyCopyToClipboardButton } from '@skyux/forms';

@Component({
  imports: [SkyCode, SkyCopyToClipboardButton],
  selector: 'app-copy-to-clipboard-button',
  templateUrl: './copy-to-clipboard-button.component.html',
  styleUrls: ['./copy-to-clipboard-button.component.scss'],
})
export class CopyToClipboardButtonComponent {
  protected readonly authorizationUrl =
    'https://app.blackbaud.com/oauth/authorize';
  protected readonly clientId = 'cb273b14-cfa8-4420-b9aa-4952c4ce030a';
}
