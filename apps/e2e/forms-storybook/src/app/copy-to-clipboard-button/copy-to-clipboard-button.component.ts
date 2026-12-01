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
  protected readonly eventUrl = 'https://www.example.com/events/annual-gala';
  protected readonly confirmationCode = 'GALA-2026-0412';
}
