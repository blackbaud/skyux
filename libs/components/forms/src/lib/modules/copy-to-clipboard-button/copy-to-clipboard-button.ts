import {
  Component,
  DestroyRef,
  Injector,
  afterNextRender,
  inject,
  input,
  signal,
} from '@angular/core';
import { SkyAppWindowRef, SkyLiveAnnouncerService } from '@skyux/core';
import { SkyLibResourcesService } from '@skyux/i18n';
import {
  SkyPopoverMessage,
  SkyPopoverMessageType,
  SkyPopoverModule,
} from '@skyux/popovers';

import { Subject, firstValueFrom } from 'rxjs';

import { SkyButton } from '../button/button';
import { SkyFormsResourcesModule } from '../shared/sky-forms-resources.module';

const SUCCESS_POPOVER_DURATION = 3000;

/**
 * Displays a button that copies text to the clipboard and shows whether the
 * copy succeeded.
 * @preview
 */
@Component({
  selector: 'sky-copy-to-clipboard-button',
  templateUrl: './copy-to-clipboard-button.html',
  imports: [SkyButton, SkyFormsResourcesModule, SkyPopoverModule],
})
export class SkyCopyToClipboardButton {
  readonly #injector = inject(Injector);
  readonly #liveAnnouncer = inject(SkyLiveAnnouncerService);
  readonly #resources = inject(SkyLibResourcesService);
  readonly #windowRef = inject(SkyAppWindowRef);

  /**
   * The text to copy to the clipboard.
   */
  public readonly copyText = input.required<string>();

  /**
   * The accessible label for the button. Use a label that describes what the
   * button copies when a page has more than one copy to clipboard button.
   * @default "Copy to clipboard"
   */
  public readonly labelText = input<string>();

  protected readonly copyFailed = signal(false);

  // The popover reports the result of a copy, so it's only attached to the
  // button while a result is showing.
  protected readonly popoverAttached = signal(false);

  protected readonly popoverMessageStream = new Subject<SkyPopoverMessage>();

  #autoCloseTimeout: number | undefined;

  #notifyPopoverClosed: (() => void) | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.#clearAutoClose());
  }

  protected async copy(): Promise<void> {
    this.#clearAutoClose();

    // A click while a result is showing also closes that result's popover, so
    // wait for it to close before showing the new result.
    const previousResultClosed = this.popoverAttached()
      ? new Promise<void>((resolve) => (this.#notifyPopoverClosed = resolve))
      : undefined;

    const copyFailed = !(await this.#tryWriteToClipboard());

    this.#liveAnnouncer.announce(await this.#getResultMessage(copyFailed));

    await previousResultClosed;

    // The popover trigger toggles the popover when the click reaches it, which
    // can happen after the copy finishes, so let the click finish first.
    await new Promise((resolve) =>
      this.#windowRef.nativeWindow.setTimeout(resolve),
    );

    this.#showResult(copyFailed);
  }

  protected onPopoverClosed(): void {
    this.#clearAutoClose();
    this.popoverAttached.set(false);
    this.#notifyPopoverClosed?.();
    this.#notifyPopoverClosed = undefined;
  }

  async #tryWriteToClipboard(): Promise<boolean> {
    try {
      await this.#windowRef.nativeWindow.navigator.clipboard.writeText(
        this.copyText(),
      );

      return true;
    } catch {
      // The clipboard is unavailable or access was denied.
      return false;
    }
  }

  #showResult(copyFailed: boolean): void {
    this.#clearAutoClose();
    this.copyFailed.set(copyFailed);
    this.popoverAttached.set(true);

    afterNextRender(
      () => {
        this.popoverMessageStream.next({ type: SkyPopoverMessageType.Open });

        // Copies started close together can show results back to back, so
        // only the latest result decides whether the popover closes itself.
        this.#clearAutoClose();

        if (!this.copyFailed()) {
          this.#autoCloseTimeout = this.#windowRef.nativeWindow.setTimeout(
            () => {
              this.popoverMessageStream.next({
                type: SkyPopoverMessageType.Close,
              });
            },
            SUCCESS_POPOVER_DURATION,
          );
        }
      },
      { injector: this.#injector },
    );
  }

  #clearAutoClose(): void {
    this.#windowRef.nativeWindow.clearTimeout(this.#autoCloseTimeout);
    this.#autoCloseTimeout = undefined;
  }

  async #getResultMessage(copyFailed: boolean): Promise<string> {
    if (!copyFailed) {
      return await firstValueFrom(
        this.#resources.getString('skyux_copy_to_clipboard_button_success'),
      );
    }

    const [failure, hint] = await Promise.all([
      firstValueFrom(
        this.#resources.getString('skyux_copy_to_clipboard_button_failure'),
      ),
      firstValueFrom(
        this.#resources.getString(
          'skyux_copy_to_clipboard_button_failure_hint',
        ),
      ),
    ]);

    return `${failure} ${hint}`;
  }
}
