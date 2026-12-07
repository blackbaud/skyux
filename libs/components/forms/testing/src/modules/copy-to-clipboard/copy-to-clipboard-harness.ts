import { HarnessPredicate } from '@angular/cdk/testing';
import { SkyComponentHarness } from '@skyux/core/testing';
import { SkyPopoverHarness } from '@skyux/popovers/testing';

import { SkyButtonHarness } from '../button/button-harness';

import { SkyCopyToClipboardHarnessFilters } from './copy-to-clipboard-harness-filters';

/**
 * Harness for interacting with a copy to clipboard component in tests.
 * @preview
 */
export class SkyCopyToClipboardHarness extends SkyComponentHarness {
  /**
   * @internal
   */
  public static hostSelector = 'sky-copy-to-clipboard';

  #getButton = this.locatorFor(SkyButtonHarness);
  #getResultPopover = this.locatorFor(SkyPopoverHarness);

  /**
   * Gets a `HarnessPredicate` that can be used to search for a
   * `SkyCopyToClipboardHarness` that meets certain criteria.
   */
  public static with(
    filters: SkyCopyToClipboardHarnessFilters,
  ): HarnessPredicate<SkyCopyToClipboardHarness> {
    return SkyCopyToClipboardHarness.getDataSkyIdPredicate(filters);
  }

  /**
   * Clicks the button to copy the content of the copy target to the clipboard.
   */
  public async click(): Promise<void> {
    await (await this.#getButton()).click();
  }

  /**
   * Gets the display style of the button.
   */
  public async getButtonStyle(): Promise<'default' | 'icon-borderless'> {
    // The component only renders these two of the button's styles.
    return (await (await this.#getButton()).getButtonStyle()) as
      'default' | 'icon-borderless';
  }

  /**
   * Gets the button's accessible label, such as "Copy event link to clipboard".
   */
  public async getAriaLabel(): Promise<string | null> {
    return await (await this.#getButton()).getAriaLabel();
  }

  /**
   * Gets the result of the last copy while its message is showing, or
   * `undefined` when no message is showing.
   */
  public async getResult(): Promise<'success' | 'failure' | undefined> {
    const popover = await this.#getResultPopover();

    if (!(await popover.isOpen())) {
      return undefined;
    }

    // Read the popover type rather than the message, so the result doesn't
    // depend on the message's wording or language.
    const container = await (
      await popover.getPopoverContent()
    ).querySelector('.sky-popover-container');

    return (await container.hasClass('sky-popover-danger'))
      ? 'failure'
      : 'success';
  }
}
