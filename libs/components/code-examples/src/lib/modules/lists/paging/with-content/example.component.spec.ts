import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkyPagingHarness, SkyRepeaterHarness } from '@skyux/lists/testing';

import { ListsPagingWithContentExampleComponent } from './example.component';

describe('Paging example', () => {
  async function setupTest(
    options: {
      dataSkyId?: string;
    } = {},
  ): Promise<{
    pagingHarness: SkyPagingHarness;
    fixture: ComponentFixture<ListsPagingWithContentExampleComponent>;
  }> {
    await TestBed.configureTestingModule({
      imports: [ListsPagingWithContentExampleComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(
      ListsPagingWithContentExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);

    const pagingHarness: SkyPagingHarness = options.dataSkyId
      ? await loader.getHarness(
          SkyPagingHarness.with({
            dataSkyId: options.dataSkyId,
          }),
        )
      : await loader.getHarness(SkyPagingHarness);

    return { pagingHarness, fixture };
  }

  it('should set up the paging content', async () => {
    const { pagingHarness, fixture } = await setupTest({
      dataSkyId: 'my-paging-content',
    });

    await expectAsync(pagingHarness.getCurrentPage()).toBeResolvedTo(1);

    const contentHarness = await (
      await pagingHarness.getPagingContent()
    ).queryHarness(SkyRepeaterHarness);

    let items = await contentHarness.getRepeaterItems();

    await expectAsync(items[0].getTitleText()).toBeResolvedTo('Abed');

    await pagingHarness.clickPageButton(4);

    fixture.detectChanges();
    await fixture.whenStable();

    await expectAsync(pagingHarness.getCurrentPage()).toBeResolvedTo(4);

    items = await contentHarness.getRepeaterItems();

    await expectAsync(items[0].getTitleText()).toBeResolvedTo('Shirley');

    await expectAsync(pagingHarness.clickNextButton()).toBeRejectedWithError(
      'Could not click the next button because it is disabled.',
    );

    await pagingHarness.clickPreviousButton();

    fixture.detectChanges();
    await fixture.whenStable();

    await expectAsync(pagingHarness.getCurrentPage()).toBeResolvedTo(3);

    items = await contentHarness.getRepeaterItems();

    await expectAsync(items[0].getTitleText()).toBeResolvedTo('Leonard');

    await expectAsync(pagingHarness.clickPageButton(2)).toBeRejectedWithError(
      'Could not find page button 2.',
    );
  });
});
