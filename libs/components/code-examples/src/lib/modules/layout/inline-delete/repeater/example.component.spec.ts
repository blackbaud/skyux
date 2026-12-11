import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness } from '@skyux/forms/testing';
import { SkyInlineDeleteHarness } from '@skyux/layout/testing';
import {
  SkyRepeaterHarness,
  SkyRepeaterItemHarness,
} from '@skyux/lists/testing';

import { LayoutInlineDeleteRepeaterExampleComponent } from './example.component';

describe('Custom component inline delete example', () => {
  async function setupTest(): Promise<{
    loader: HarnessLoader;
    repeaterHarness: SkyRepeaterHarness;
  }> {
    TestBed.configureTestingModule({
      imports: [LayoutInlineDeleteRepeaterExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });
    const fixture = TestBed.createComponent(
      LayoutInlineDeleteRepeaterExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const repeaterHarness = await loader.getHarness(SkyRepeaterHarness);

    return { loader, repeaterHarness };
  }

  async function showInlineDelete(
    item: SkyRepeaterItemHarness,
  ): Promise<SkyInlineDeleteHarness> {
    const dropdown = await item.getContextMenuDropdown();
    await dropdown.clickDropdownButton();

    const menu = await dropdown.getDropdownMenu();
    const [deleteMenuItem] = await menu.getItems();
    await deleteMenuItem.click();

    return await item.queryHarness(SkyInlineDeleteHarness);
  }

  it('should delete the repeater item', async () => {
    const { repeaterHarness } = await setupTest();

    const [item] = await repeaterHarness.getRepeaterItems({
      titleText: /^Individual/,
    });
    const deleteHarness = await showInlineDelete(item);

    await deleteHarness.clickDeleteButton();

    expect((await repeaterHarness.getRepeaterItems()).length).toBe(2);
    expect(
      (await repeaterHarness.getRepeaterItems({ titleText: /^Individual/ }))
        .length,
    ).toBe(0);
  });

  it('should keep the repeater item when the deletion is canceled', async () => {
    const { repeaterHarness } = await setupTest();

    const [item] = await repeaterHarness.getRepeaterItems({
      titleText: /^Foursome/,
    });
    const deleteHarness = await showInlineDelete(item);

    await deleteHarness.clickCancelButton();

    expect((await repeaterHarness.getRepeaterItems()).length).toBe(3);
    await expectAsync(
      item.queryHarnessOrNull(SkyInlineDeleteHarness),
    ).toBeResolvedTo(null);
  });

  it('should restore deleted repeater items when reset', async () => {
    const { loader, repeaterHarness } = await setupTest();

    const [item] = await repeaterHarness.getRepeaterItems({
      titleText: /^Individual/,
    });
    await (await showInlineDelete(item)).clickDeleteButton();

    const resetButton = await loader.getHarness(
      SkyButtonHarness.with({ dataSkyId: 'reset-button' }),
    );
    await resetButton.click();

    expect((await repeaterHarness.getRepeaterItems()).length).toBe(3);
    expect(
      (await repeaterHarness.getRepeaterItems({ titleText: /^Individual/ }))
        .length,
    ).toBe(1);
  });
});
