import { HarnessPredicate } from '@angular/cdk/testing';
import { SkyComponentHarness } from '@skyux/core/testing';
import { SkyPopoverHarness } from '@skyux/popovers/testing';

import { SkyButtonHarness } from '../button/button-harness';

import { SkyCopyToClipboardButtonHarnessFilters } from './copy-to-clipboard-button-harness-filters';

/**
 * Harness for interacting with a copy to clipboard button component in tests.
 * @preview
 */
export class SkyCopyToClipboardButtonHarness extends SkyComponentHarness {
  /**
   * @internal
   */
  public static hostSelector = 'sky-copy-to-clipboard-button';

  #getButton = this.locatorFor(SkyButtonHarness);
  #getResultPopover = this.locatorFor(SkyPopoverHarness);

  /**
   * Gets a `HarnessPredicate` that can be used to search for a
   * `SkyCopyToClipboardButtonHarness` that meets certain criteria.
   */
  public static with(
    filters: SkyCopyToClipboardButtonHarnessFilters,
  ): HarnessPredicate<SkyCopyToClipboardButtonHarness> {
    return SkyCopyToClipboardButtonHarness.getDataSkyIdPredicate(filters);
  }

  /**
   * Clicks the button to copy its text to the clipboard.
   */
  public async click(): Promise<void> {
    await (await this.#getButton()).click();
  }

  /**
   * Gets the button's accessible label.
   */
  public async getLabelText(): Promise<string> {
    return await (await this.#getButton()).getLabelText();
  }

  /**
   * Gets the message that reports whether the text was copied, or `undefined`
   * when no message is showing.
   */
  public async getResultMessage(): Promise<string | undefined> {
    const popover = await this.#getResultPopover();

    if (!(await popover.isOpen())) {
      return undefined;
    }

    const text = await (await popover.getPopoverContent()).getBodyText();

    // The failure message spans two paragraphs; join them with one space.
    return text.replace(/\s+/g, ' ');
  }
}
