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
  imports: [SkyButton, SkyFormsResourcesModule, SkyPopoverModule],
})
export class SkyCopyToClipboard {
  readonly #elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly #injector = inject(Injector);
  readonly #liveAnnouncer = inject(SkyLiveAnnouncerService);
  readonly #resources = inject(SkyLibResourcesService);
  readonly #windowRef = inject(SkyAppWindowRef);

  /**
   * The display style of the button. Use `icon-borderless` for an icon-only
   * button beside the content it copies, or `default` for a secondary button
   * with a visible label.
   * @default "default"
   */
  public readonly buttonStyle = input<'default' | 'icon-borderless'>('default');

  /**
   * The element that contains the content to copy. For an `input` or `textarea`
   * element, its current value is copied; for any other element, its text
   * content is copied without leading or trailing whitespace. The content is
   * read when the button is clicked.
   */
  public readonly copyTarget = input.required<HTMLElement>();

  /**
   * The button's label. It's visible when `buttonStyle` is `default` and is
   * the accessible label when `buttonStyle` is `icon-borderless`. Use a label
   * that describes what the button copies when a page has more than one copy
   * to clipboard button.
   * @default "Copy" for the `default` style; "Copy to clipboard" for the `icon-borderless` style
   */
  public readonly labelText = input<string>();

  protected readonly copyFailed = signal(false);

  // The popover reports the result of a copy, so it's only attached to the
  // button while a result is showing.
  protected readonly popoverAttached = signal(false);

  protected readonly popoverMessageStream = new Subject<SkyPopoverMessage>();

  #autoCloseTimeout: number | undefined;

  #notifyPopoverClosed: (() => void) | undefined;

  #popoverClosing: Promise<void> | undefined;

  // Only the latest copy reports its result. Destroying the component also
  // moves this on, so a copy still pending then reports nothing.
  #latestCopy = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.#latestCopy++;
      this.#clearAutoClose();
    });
  }

  protected async copy(): Promise<void> {
    const copy = ++this.#latestCopy;
    this.#clearAutoClose();

    // A click while a result is showing also closes that result's popover, so
    // wait for it to close before showing the new result. Clicks made while it
    // is still closing wait for the same close.
    if (this.popoverAttached() && !this.#popoverClosing) {
      this.#popoverClosing = new Promise<void>(
        (resolve) => (this.#notifyPopoverClosed = resolve),
      );
    }

    const previousResultClosed = this.#popoverClosing;

    this.#liveAnnouncer.clear();

    const copyFailed = !(await this.#tryWriteToClipboard());
    const resultMessage = await this.#getResultMessage(copyFailed);

    // Wait for a later task before announcing and showing the result. Screen
    // readers only re-read a repeated message when it's cleared and set again
    // in separate tasks, and the popover trigger toggles the popover when the
    // click reaches it, which can happen after the copy finishes.
    await new Promise((resolve) =>
      this.#windowRef.nativeWindow.setTimeout(resolve),
    );

    await previousResultClosed;

    if (copy !== this.#latestCopy) {
      return;
    }

    this.#liveAnnouncer.announce(resultMessage);
    this.#showResult(copyFailed);
  }

  protected onPopoverClosed(): void {
    this.#clearAutoClose();
    this.popoverAttached.set(false);
    this.#notifyPopoverClosed?.();
    this.#notifyPopoverClosed = undefined;
    this.#popoverClosing = undefined;
  }

  async #tryWriteToClipboard(): Promise<boolean> {
    try {
      await this.#windowRef.nativeWindow.navigator.clipboard.writeText(
        getContentToCopy(this.copyTarget()),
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
  if (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement
  ) {
    return target.value;
  }

  // An element's text content is never null; only documents and document
  // types return null.
  return (target.textContent as string).trim();
}
