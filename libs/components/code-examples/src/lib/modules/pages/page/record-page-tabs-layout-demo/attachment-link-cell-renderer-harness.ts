import { ComponentHarness } from '@angular/cdk/testing';

/**
 * Harness for interacting with the attachment link cell renderer in tests.
 */
export class AttachmentLinkCellRendererHarness extends ComponentHarness {
  public static readonly hostSelector = 'app-attachment-link-cell-renderer';

  #getLink = this.locatorFor('a');

  public async getText(): Promise<string> {
    return await (await this.#getLink()).text();
  }

  public async getAriaLabel(): Promise<string | null> {
    return await (await this.#getLink()).getAttribute('aria-label');
  }
}
