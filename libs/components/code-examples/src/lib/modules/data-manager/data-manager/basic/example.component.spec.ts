import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkyDataGridHarness } from '@skyux/data-grid/testing';
import { SkyDataManagerHarness } from '@skyux/data-manager/testing';
import { SkyFilterBarHarness } from '@skyux/filter-bar/testing';
import { SkyButtonHarness, SkyCheckboxHarness } from '@skyux/forms/testing';
import { SkyRepeaterHarness } from '@skyux/lists/testing';

import { provideSkyAgGridTesting } from '@skyux/ag-grid/testing';
import { DataManagerBasicExampleComponent } from './example.component';

describe('Data manager basic example', () => {
  async function setupTest(options?: { dataSkyId: string }): Promise<{
    dataManagerHarness: SkyDataManagerHarness;
    fixture: ComponentFixture<DataManagerBasicExampleComponent>;
    loader: HarnessLoader;
  }> {
    await TestBed.configureTestingModule({
      imports: [DataManagerBasicExampleComponent],
      providers: [provideSkyAgGridTesting()],
    }).compileComponents();

    const fixture = TestBed.createComponent(DataManagerBasicExampleComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const dataManagerHarness = options?.dataSkyId
      ? await loader.getHarness(
          SkyDataManagerHarness.with({ dataSkyId: options.dataSkyId }),
        )
      : await loader.getHarness(SkyDataManagerHarness);

    return { dataManagerHarness, fixture, loader };
  }

  it('should set up the component', async () => {
    const { dataManagerHarness, fixture } = await setupTest();

    const toolbarHarness = await dataManagerHarness.getToolbar();
    await toolbarHarness.clickSelectAll();

    const sortButtonHarness = await toolbarHarness.getSortButton();
    expect(sortButtonHarness).not.toBeNull();

    const repeaterView = await dataManagerHarness.getView({
      viewId: 'repeaterView',
    });
    const repeaterHarness = await repeaterView.queryHarness(SkyRepeaterHarness);
    const repeaterItems = await repeaterHarness.getRepeaterItems();
    expect(repeaterItems.length).toBe(4);

    for (const item of repeaterItems) {
      await expectAsync(item.isSelected()).toBeResolvedTo(true);
    }

    await toolbarHarness.clickClearAll();
    for (const item of repeaterItems) {
      await expectAsync(item.isSelected()).toBeResolvedTo(false);
    }

    const viewActionsHarness = await toolbarHarness.getViewActions();
    expect(viewActionsHarness).not.toBeNull();

    const views = await viewActionsHarness?.getRadioButtons();
    await views?.[1].check();
    fixture.detectChanges();
    await fixture.whenStable();

    const searchHarness = await toolbarHarness.getSearch();
    expect(searchHarness).not.toBeNull();

    const columnPicker = await toolbarHarness.openColumnPicker();
    const columns = await columnPicker.getColumns();
    expect(columns.length).toBe(2);
  });

  it('should show orange fruits after the Hide orange filter is turned off', async () => {
    const { dataManagerHarness, fixture, loader } = await setupTest();
    const docLoader = TestbedHarnessEnvironment.documentRootLoader(fixture);

    const repeaterView = await dataManagerHarness.getView({
      viewId: 'repeaterView',
    });
    const repeaterHarness = await repeaterView.queryHarness(SkyRepeaterHarness);
    expect((await repeaterHarness.getRepeaterItems()).length).toBe(4);

    const filterBarHarness = await loader.getHarness(SkyFilterBarHarness);
    await (await filterBarHarness.getItem({ filterId: 'hideOrange' })).click();

    for (const checkbox of await docLoader.getAllHarnesses(
      SkyCheckboxHarness,
    )) {
      if ((await checkbox.getLabelText()) === 'Hide orange fruits') {
        await expectAsync(checkbox.isChecked()).toBeResolvedTo(true);
        await checkbox.uncheck();
      }
    }

    for (const button of await docLoader.getAllHarnesses(SkyButtonHarness)) {
      if ((await button.getLabelText()) === 'Apply') {
        await button.click();
      }
    }

    fixture.detectChanges();
    await fixture.whenStable();

    expect((await repeaterHarness.getRepeaterItems()).length).toBe(6);
  });

  it('should remember a column that is deselected in the column picker', async () => {
    const { dataManagerHarness, fixture } = await setupTest();

    const toolbarHarness = await dataManagerHarness.getToolbar();
    const viewActionsHarness = await toolbarHarness.getViewActions();
    const views = await viewActionsHarness?.getRadioButtons();
    await views?.[1].check();
    fixture.detectChanges();
    await fixture.whenStable();

    const gridView = await dataManagerHarness.getView({ viewId: 'gridView' });
    const gridHarness = await gridView.queryHarness(SkyDataGridHarness);
    await expectAsync(gridHarness.isGridReady()).toBeResolvedTo(true);

    const columnPicker = await toolbarHarness.openColumnPicker();
    await (
      await columnPicker.getColumn({ titleText: 'Description' })
    ).deselect();
    await columnPicker.saveAndClose();

    const updatedColumnPicker = await toolbarHarness.openColumnPicker();
    const nameColumn = await updatedColumnPicker.getColumn({
      titleText: 'Fruit name',
    });
    const descriptionColumn = await updatedColumnPicker.getColumn({
      titleText: 'Description',
    });
    await expectAsync(nameColumn.isSelected()).toBeResolvedTo(true);
    await expectAsync(descriptionColumn.isSelected()).toBeResolvedTo(false);
  });
});
