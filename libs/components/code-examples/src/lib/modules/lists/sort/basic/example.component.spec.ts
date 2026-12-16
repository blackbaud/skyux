import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkyRepeaterHarness, SkySortHarness } from '@skyux/lists/testing';

import { ListsSortBasicExampleComponent } from './example.component';

describe('Sort demo', () => {
  async function setupTest(
    options: {
      dataSkyId?: string;
    } = {},
  ): Promise<{
    repeaterHarness: SkyRepeaterHarness;
    sortHarness: SkySortHarness;
    fixture: ComponentFixture<ListsSortBasicExampleComponent>;
  }> {
    await TestBed.configureTestingModule({
      imports: [ListsSortBasicExampleComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(ListsSortBasicExampleComponent);
    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);

    const sortHarness: SkySortHarness = options.dataSkyId
      ? await loader.getHarness(
          SkySortHarness.with({
            dataSkyId: options.dataSkyId,
          }),
        )
      : await loader.getHarness(SkySortHarness);

    const repeaterHarness = await loader.getHarness(SkyRepeaterHarness);

    return { repeaterHarness, sortHarness, fixture };
  }

  it('should set up the component', async () => {
    const { repeaterHarness, sortHarness } = await setupTest();

    let repeaterItems = await repeaterHarness.getRepeaterItems();
    await expectAsync(repeaterItems[0].getTitleText()).toBeResolvedTo(
      'Investigate leads',
    );

    await sortHarness.click();

    const items = await sortHarness.getItems();

    await expectAsync(items[0].isActive()).toBeResolvedTo(false);
    await expectAsync(items[1].getText()).toBeResolvedTo('Assigned to (Z - A)');
    await expectAsync(items[2].isActive()).toBeResolvedTo(true);

    await items[3].click();

    await expectAsync(items[3].isActive()).toBeResolvedTo(true);

    repeaterItems = await repeaterHarness.getRepeaterItems();
    await expectAsync(repeaterItems[0].getTitleText()).toBeResolvedTo(
      'Send thank you note',
    );
  });
});
