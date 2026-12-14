import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import {
  SkyMediaQueryTestingController,
  provideSkyMediaQueryTesting,
} from '@skyux/core/testing';
import { SkyTileDashboardHarness } from '@skyux/tiles/testing';

import { TilesBasicExampleComponent } from './example.component';

describe('Tile dashboard example', () => {
  async function setupTest(
    options: {
      dataSkyId?: string;
    } = {},
  ): Promise<{
    tileDashboardHarness: SkyTileDashboardHarness;
    mediaQueryController: SkyMediaQueryTestingController;
  }> {
    await TestBed.configureTestingModule({
      imports: [TilesBasicExampleComponent],
      providers: [provideNoopSkyAnimations(), provideSkyMediaQueryTesting()],
    }).compileComponents();

    const mediaQueryController = TestBed.inject(SkyMediaQueryTestingController);

    const fixture = TestBed.createComponent(TilesBasicExampleComponent);
    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);

    const tileDashboardHarness: SkyTileDashboardHarness = options.dataSkyId
      ? await loader.getHarness(
          SkyTileDashboardHarness.with({
            dataSkyId: options.dataSkyId,
          }),
        )
      : await loader.getHarness(SkyTileDashboardHarness);

    return { tileDashboardHarness, mediaQueryController };
  }

  it('should set up the tile dashboard', async () => {
    const { tileDashboardHarness, mediaQueryController } = await setupTest();

    mediaQueryController.setBreakpoint('lg');

    await expectAsync(tileDashboardHarness.isMultiColumn()).toBeResolvedTo(
      true,
    );

    const tileHarness = await tileDashboardHarness.getTile({
      dataSkyId: 'tile-1',
    });

    await expectAsync(tileHarness.isExpanded()).toBeResolvedTo(false);
    await tileHarness.expand();
    await expectAsync(tileHarness.isExpanded()).toBeResolvedTo(true);

    const alertSpy = spyOn(window, 'alert');
    await tileHarness.clickSettingsButton();

    expect(alertSpy).toHaveBeenCalledWith('tile settings clicked');

    const tileContentHarness = await tileHarness.getContent();

    const tileContentSectionHarness = await tileContentHarness.getSection({
      dataSkyId: 'section-1',
    });

    await expectAsync(
      (await tileContentSectionHarness.host()).text(),
    ).toBeResolvedTo('Section 1');
  });
});
