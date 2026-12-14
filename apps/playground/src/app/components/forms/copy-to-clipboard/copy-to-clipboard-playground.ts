import { Component, DestroyRef, inject } from '@angular/core';
import { SkyCode } from '@skyux/code';
import { SkyCopyToClipboard } from '@skyux/forms';
import { SkyBoxModule } from '@skyux/layout';
import { SkyPageModule } from '@skyux/pages';

@Component({
  imports: [SkyBoxModule, SkyCode, SkyCopyToClipboard, SkyPageModule],
  selector: 'app-copy-to-clipboard',
  templateUrl: './copy-to-clipboard-playground.html',
})
export default class CopyToClipboardPlayground {
  protected readonly url = 'https://www.example.com/events/annual-gala';
  protected readonly confirmationCode = 'GALA-2026-0412';

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      // The clipboard is unavailable outside secure contexts.
      if (navigator.clipboard) {
        delete (navigator.clipboard as Partial<Clipboard>).writeText;
      }
    });
  }

  protected failNextCopy(): void {
    const clipboard = navigator.clipboard;

    // Fails one copy, then restores the real clipboard.
    clipboard.writeText = (): Promise<void> => {
      delete (clipboard as Partial<Clipboard>).writeText;

      return Promise.reject(new DOMException('Denied', 'NotAllowedError'));
    };
  }
}
