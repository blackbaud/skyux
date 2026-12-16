import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import {
  SkyHelpTestingController,
  SkyHelpTestingModule,
} from '@skyux/core/testing';
import { SkyHelpInlineHarness } from '@skyux/help-inline/testing';

import { AngularTreeComponentAngularTreeHelpKeyExampleComponent } from './example.component';

describe('Angular tree with help key example', () => {
  async function setupTest(): Promise<{
    helpController: SkyHelpTestingController;
    loader: HarnessLoader;
  }> {
    const fixture = TestBed.createComponent(
      AngularTreeComponentAngularTreeHelpKeyExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const helpController = TestBed.inject(SkyHelpTestingController);

    fixture.detectChanges();
    await fixture.whenStable();

    return { helpController, loader };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        AngularTreeComponentAngularTreeHelpKeyExampleComponent,
        SkyHelpTestingModule,
      ],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should open the help key for a node', async () => {
    const { helpController, loader } = await setupTest();

    await (
      await loader.getHarness(
        SkyHelpInlineHarness.with({
          ancestor: '[data-sky-id="node-Burmese"]',
        }),
      )
    ).click();

    helpController.expectCurrentHelpKey('cat-burmese');
  });

  it('should show help popover content for a node without a help key', async () => {
    const { loader } = await setupTest();

    const helpInline = await loader.getHarness(
      SkyHelpInlineHarness.with({ ancestor: '[data-sky-id="node-Beagle"]' }),
    );
    await helpInline.click();

    await expectAsync(helpInline.getPopoverContent()).toBeResolvedTo(
      'Example help content for beagles.',
    );
  });
});
