import {
  Component,
  DestroyRef,
  ElementRef,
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

import { SkyCopyToClipboardButtonStyle } from './copy-to-clipboard-button-style';

// The default theme doesn't define the auto-dismiss duration token.
const DEFAULT_AUTO_DISMISS_DURATION = 6000;

/**
 * Displays a button that copies text to the clipboard and shows whether the
 * copy succeeded.
 * @preview
 */
@Component({
  selector: 'sky-copy-to-clipboard',
  templateUrl: './copy-to-clipboard.html',
  host: { '(click)': 'copy()' },
  imports: [SkyButton, SkyFormsResourcesModule, SkyPopoverModule],
})
export class SkyCopyToClipboard {
  readonly #destroyRef = inject(DestroyRef);
  readonly #elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly #injector = inject(Injector);
  readonly #liveAnnouncer = inject(SkyLiveAnnouncerService);
  readonly #resources = inject(SkyLibResourcesService);
  readonly #windowRef = inject(SkyAppWindowRef);

  /**
   * The display style of the button. Use `default` for a secondary button with a
   * visible label when copying is essential to completing the task, such as
   * copying a value to configure a connection or a snippet to embed a form on a
   * website. Use `icon-borderless` for an icon-only button when copying is
   * helpful but not required.
   * @default "default"
   */
  public readonly buttonStyle = input<SkyCopyToClipboardButtonStyle>('default');

  /**
   * The element that contains the content to copy. For an `input` or `textarea`
   * element, its current value is copied; for any other element, its text
   * content is copied without leading or trailing whitespace. The content is
   * read when the button is clicked.
   */
  public readonly copyTarget = input.required<HTMLElement>();

  /**
   * A short description of the content in `copyTarget`, such as `event link`.
   * It completes the button's accessible label, "Copy {copyTargetDescriptor}
   * to clipboard", so screen reader users can tell copy to clipboard buttons
   * apart. The visible label is always "Copy".
   */
  public readonly copyTargetDescriptor = input.required<string>();

  protected readonly copyFailed = signal(false);

  // The popover reports the result of a copy, so it's only attached to the
  // button while a result is showing.
  protected readonly popoverAttached = signal(false);

  protected readonly popoverMessageStream = new Subject<SkyPopoverMessage>();

  #autoCloseTimeout: number | undefined;

  #copyPending = false;

  readonly #resultClosed = new Subject<void>();

  constructor() {
    this.#destroyRef.onDestroy(() => this.#clearAutoClose());
  }

  // Listens on the host so the copy starts after the popover trigger has
  // toggled the previous result's popover on the same click.
  protected async copy(): Promise<void> {
    if (this.#copyPending) {
      return;
    }

    // Read the content outside the clipboard error handling so a target that
    // isn't an element fails loudly instead of reporting a failed copy.
    const content = getContentToCopy(this.copyTarget());

    this.#copyPending = true;
    this.#clearAutoClose();

    // This click also closes the result that's showing, so wait for it to
    // close before showing the new result.
    const previousResultClosed = this.popoverAttached()
      ? firstValueFrom(this.#resultClosed)
      : undefined;

    let copyFailed = false;

    try {
      await this.#windowRef.nativeWindow.navigator.clipboard.writeText(content);
    } catch {
      // The clipboard is unavailable or access was denied.
      copyFailed = true;
    }

    const resultMessage = await this.#getResultMessage(copyFailed);
    await previousResultClosed;
    this.#copyPending = false;

    if (this.#destroyRef.destroyed) {
      return;
    }

    this.#liveAnnouncer.announce(resultMessage);
    this.#showResult(copyFailed);
  }

  protected onPopoverClosed(): void {
    this.#clearAutoClose();
    this.popoverAttached.set(false);
    this.#resultClosed.next();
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
            this.#getAutoDismissDuration(),
          );
        }
      },
      { injector: this.#injector },
    );
  }

  #getAutoDismissDuration(): number {
    const token = this.#windowRef.nativeWindow
      .getComputedStyle(this.#elementRef.nativeElement)
      .getPropertyValue('--sky-duration-auto_dismiss')
      .trim();
    const match = /^(\d*\.?\d+)(ms|s)$/.exec(token);

    if (!match) {
      return DEFAULT_AUTO_DISMISS_DURATION;
    }

    const duration = Number(match[1]) * (match[2] === 's' ? 1000 : 1);

    return duration > 0 ? duration : DEFAULT_AUTO_DISMISS_DURATION;
  }

  #clearAutoClose(): void {
    this.#windowRef.nativeWindow.clearTimeout(this.#autoCloseTimeout);
    this.#autoCloseTimeout = undefined;
  }

  async #getResultMessage(copyFailed: boolean): Promise<string> {
    if (!copyFailed) {
      return await firstValueFrom(
        this.#resources.getString('skyux_copy_to_clipboard_success'),
      );
    }

    const [failure, hint] = await Promise.all([
      firstValueFrom(
        this.#resources.getString('skyux_copy_to_clipboard_failure'),
      ),
      firstValueFrom(
        this.#resources.getString('skyux_copy_to_clipboard_failure_hint'),
      ),
    ]);

    return `${failure} ${hint}`;
  }
}

function getContentToCopy(target: HTMLElement): string {
  // Check the tag rather than `instanceof` so a form control in another
  // window, such as a same-origin iframe, still copies its current value.
  if (target.localName === 'input' || target.localName === 'textarea') {
    return (target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  // An element's text content is never null; only documents and document
  // types return null.
  return (target.textContent as string).trim();
}
