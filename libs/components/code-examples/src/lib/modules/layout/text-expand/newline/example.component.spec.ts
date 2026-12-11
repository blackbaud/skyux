import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyTextExpandHarness } from '@skyux/layout/testing';

import { LayoutTextExpandNewlineExampleComponent } from './example.component';

describe('Text expand with new lines example', () => {
  async function setupTest(): Promise<SkyTextExpandHarness> {
    await TestBed.configureTestingModule({
      imports: [LayoutTextExpandNewlineExampleComponent],
      providers: [provideNoopSkyAnimations()],
    }).compileComponents();

    const fixture = TestBed.createComponent(
      LayoutTextExpandNewlineExampleComponent,
    );

    return await TestbedHarnessEnvironment.documentRootLoader(
      fixture,
    ).getHarness(SkyTextExpandHarness);
  }

  it('should keep the new lines in the collapsed text', async () => {
    const textExpandHarness = await setupTest();

    await expectAsync(textExpandHarness.getText()).toBeResolvedTo(
      jasmine.stringContaining('\n'),
    );
  });

  it('should show the full text with its new lines when expanded', async () => {
    const textExpandHarness = await setupTest();

    await textExpandHarness.clickExpandCollapseButton();
    const modal = await textExpandHarness.getExpandedViewModal();

    await expectAsync(modal.getText()).toBeResolvedTo(
      'The text expand component truncates long blocks of text with an ellipsis and a link to expand the text.\nUsers select the link to expand the full text inline unless it exceeds limits on text characters or newline characters.\nIf the text exceeds those limits, then it expands in a modal view instead.\nThe component does not truncate text that is shorter than a specified threshold, and by default, it removes newline characters from truncated text.',
    );

    await modal.clickCloseButton();
  });
});
