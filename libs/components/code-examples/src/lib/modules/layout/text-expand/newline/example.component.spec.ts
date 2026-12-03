import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyTextExpandHarness } from '@skyux/layout/testing';

import { LayoutTextExpandNewlineExampleComponent } from './example.component';

describe('Text expand with new lines example', () => {
  async function setupTest(): Promise<{
    textExpandHarness: SkyTextExpandHarness;
  }> {
    await TestBed.configureTestingModule({
      imports: [LayoutTextExpandNewlineExampleComponent],
      providers: [provideNoopSkyAnimations()],
    }).compileComponents();

    const fixture = TestBed.createComponent(
      LayoutTextExpandNewlineExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);

    const textExpandHarness = await loader.getHarness(SkyTextExpandHarness);

    return { textExpandHarness };
  }

  it('should keep new lines in the truncated text', async () => {
    const { textExpandHarness } = await setupTest();

    await expectAsync(textExpandHarness.isExpanded()).toBeResolvedTo(false);
    await expectAsync(textExpandHarness.getText()).toBeResolvedTo(
      'The text expand component truncates long blocks of text with an ellipsis and a link to expand the text.\nUsers select the link to expand the full text inline unless it exceeds limits on text characters',
    );
  });

  it('should expand the text in a modal with its new lines', async () => {
    const { textExpandHarness } = await setupTest();

    // The text has more new lines than the text expand allows inline.
    await expectAsync(textExpandHarness.textExpandsToModal()).toBeResolvedTo(
      true,
    );

    await textExpandHarness.clickExpandCollapseButton();
    const modal = await textExpandHarness.getExpandedViewModal();

    await expectAsync(modal.getText()).toBeResolvedTo(
      'The text expand component truncates long blocks of text with an ellipsis and a link to expand the text.\nUsers select the link to expand the full text inline unless it exceeds limits on text characters or newline characters.\nIf the text exceeds those limits, then it expands in a modal view instead.\nThe component does not truncate text that is shorter than a specified threshold, and by default, it removes newline characters from truncated text.',
    );
    await expectAsync(textExpandHarness.isExpanded()).toBeResolvedTo(true);

    await modal.clickCloseButton();

    await expectAsync(textExpandHarness.isExpanded()).toBeResolvedTo(false);
  });
});
