import { Component } from '@angular/core';
import { SkyCode } from '@skyux/code';
import { SkyCopyToClipboard } from '@skyux/forms';

@Component({
  imports: [SkyCode, SkyCopyToClipboard],
  selector: 'app-copy-to-clipboard',
  templateUrl: './copy-to-clipboard.component.html',
  styleUrls: ['./copy-to-clipboard.component.scss'],
})
export class CopyToClipboardComponent {
  protected readonly eventUrl = 'https://www.example.com/events/annual-gala';
  protected readonly confirmationCode = 'GALA-2026-0412';
}
