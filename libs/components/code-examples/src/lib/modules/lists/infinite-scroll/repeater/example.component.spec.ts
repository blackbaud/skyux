import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import {
  SkyInfiniteScrollHarness,
  SkyRepeaterHarness,
} from '@skyux/lists/testing';

import { ListsInfiniteScrollRepeaterExampleComponent } from './example.component';

describe('Infinite scroll example', () => {
  async function setupTest(): Promise<{
    infiniteScrollHarness: SkyInfiniteScrollHarness;
    repeaterHarness: SkyRepeaterHarness;
  }> {
    await TestBed.configureTestingModule({
      imports: [ListsInfiniteScrollRepeaterExampleComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(
      ListsInfiniteScrollRepeaterExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);

    const infiniteScrollHarness: SkyInfiniteScrollHarness =
      await loader.getHarness(SkyInfiniteScrollHarness);

    const repeaterHarness = await loader.getHarness(SkyRepeaterHarness);

    return { infiniteScrollHarness, repeaterHarness };
  }

  it('should set up the component', async () => {
    const { infiniteScrollHarness, repeaterHarness } = await setupTest();

    await expectAsync(infiniteScrollHarness.isEnabled()).toBeResolvedTo(true);
    await expectAsync(
      repeaterHarness.getRepeaterItems().then((items) => items.length),
    ).toBeResolvedTo(20);

    await infiniteScrollHarness.loadMore();

    await expectAsync(infiniteScrollHarness.isEnabled()).toBeResolvedTo(true);
    await expectAsync(
      repeaterHarness.getRepeaterItems().then((items) => items.length),
    ).toBeResolvedTo(40);

    await infiniteScrollHarness.loadMore();

    await expectAsync(infiniteScrollHarness.isEnabled()).toBeResolvedTo(false);
    await expectAsync(
      repeaterHarness.getRepeaterItems().then((items) => items.length),
    ).toBeResolvedTo(60);

    await expectAsync(infiniteScrollHarness.loadMore()).toBeRejectedWithError(
      'Unable to click the "Load more" button because the infinite scroll is not enabled.',
    );
  });
});
