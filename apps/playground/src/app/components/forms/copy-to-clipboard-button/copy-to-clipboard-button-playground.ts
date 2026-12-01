import { Component } from '@angular/core';
import { SkyCode } from '@skyux/code';
import { SkyCopyToClipboardButton } from '@skyux/forms';
import { SkyBoxModule } from '@skyux/layout';
import { SkyPageModule } from '@skyux/pages';

@Component({
  imports: [SkyBoxModule, SkyCode, SkyCopyToClipboardButton, SkyPageModule],
  selector: 'app-copy-to-clipboard-button',
  templateUrl: './copy-to-clipboard-button-playground.html',
})
export default class CopyToClipboardButtonPlayground {
  protected readonly url = 'https://app.blackbaud.com/oauth/authorize';
  protected readonly clientId = 'cb273b14-cfa8-4420-b9aa-4952c4ce030a';

  protected failNextCopies(): void {
    navigator.clipboard.writeText = (): Promise<void> =>
      Promise.reject(new DOMException('Denied', 'NotAllowedError'));
  }
}
