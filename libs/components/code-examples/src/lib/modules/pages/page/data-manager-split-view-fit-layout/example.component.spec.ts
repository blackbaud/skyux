import { HarnessLoader, TestElement } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkyDataManagerHarness } from '@skyux/data-manager/testing';
import { SkyInputBoxHarness } from '@skyux/forms/testing';
import { SkyDescriptionListHarness } from '@skyux/layout/testing';
import { SkyRepeaterHarness } from '@skyux/lists/testing';
import {
  SkyConfirmTestingController,
  SkyConfirmTestingModule,
} from '@skyux/modals/testing';
import { SkyPageHarness } from '@skyux/pages/testing';
import { SkySplitViewHarness } from '@skyux/split-view/testing';

import { PagesPageDataManagerSplitViewFitLayoutExampleComponent } from './example.component';

describe('Data manager with split view in a fit layout page example', () => {
  async function setupTest(): Promise<{
    confirmController: SkyConfirmTestingController;
    fixture: ComponentFixture<PagesPageDataManagerSplitViewFitLayoutExampleComponent>;
    loader: HarnessLoader;
    component: PagesPageDataManagerSplitViewFitLayoutExampleComponent;
  }> {
    await TestBed.configureTestingModule({
      imports: [
        PagesPageDataManagerSplitViewFitLayoutExampleComponent,
        SkyConfirmTestingModule,
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(
      PagesPageDataManagerSplitViewFitLayoutExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const component = fixture.componentInstance;
    const confirmController = TestBed.inject(SkyConfirmTestingController);

    return { confirmController, fixture, loader, component };
  }

  async function getRecordDetails(loader: HarnessLoader): Promise<string[]> {
    const descriptionList = await loader.getHarness(SkyDescriptionListHarness);
    const content = await descriptionList.getContent();

    return await Promise.all(content.map((item) => item.getDescriptionText()));
  }

  async function getInput(
    loader: HarnessLoader,
    dataSkyId: string,
  ): Promise<TestElement> {
    const inputBox = await loader.getHarness(
      SkyInputBoxHarness.with({ dataSkyId }),
    );

    return await inputBox.querySelector('input, textarea');
  }

  async function clickRepeaterItem(
    fixture: ComponentFixture<PagesPageDataManagerSplitViewFitLayoutExampleComponent>,
    loader: HarnessLoader,
    index: number,
  ): Promise<void> {
    const repeaterHarness = await loader.getHarness(SkyRepeaterHarness);
    const repeaterItems = await repeaterHarness.getRepeaterItems();

    await repeaterItems[index].click();
    fixture.detectChanges();
    await fixture.whenStable();
  }

  it('should create the component', async () => {
    const { fixture, component } = await setupTest();

    fixture.detectChanges();

    expect(component).toBeTruthy();
  });

  it('should have correct page layout', async () => {
    const { fixture, loader } = await setupTest();

    fixture.detectChanges();

    const pageHarness = await loader.getHarness(SkyPageHarness);
    await expectAsync(pageHarness.getLayout()).toBeResolvedTo('fit');
  });

  it('should initialize with first item selected', async () => {
    const { fixture, loader } = await setupTest();

    fixture.detectChanges();
    await fixture.whenStable();

    await expectAsync(getRecordDetails(loader)).toBeResolvedTo([
      '73.19',
      '5/13/2020',
      'amazon.com',
      'amzn-office-supply-order-5-13-19.png',
    ]);
  });

  it('should set up data manager with correct configuration', async () => {
    const { fixture, loader } = await setupTest();

    fixture.detectChanges();

    const dataManagerHarness = await loader.getHarness(SkyDataManagerHarness);

    // Verify dock type is 'fill'
    await expectAsync(dataManagerHarness.getDockType()).toBeResolvedTo('fill');

    // Get the data view
    const dataView = await dataManagerHarness.getView({
      viewId: 'dataManagerView',
    });
    expect(dataView).toBeTruthy();
  });

  it('should set up split view with correct configuration', async () => {
    const { fixture, loader } = await setupTest();

    fixture.detectChanges();

    const splitViewHarness = await loader.getHarness(SkySplitViewHarness);

    // Verify dock type is 'fill'
    await expectAsync(splitViewHarness.getDockType()).toBeResolvedTo('fill');

    // Verify both drawer and workspace are visible
    await expectAsync(splitViewHarness.getDrawerIsVisible()).toBeResolvedTo(
      true,
    );
    await expectAsync(splitViewHarness.getWorkspaceIsVisible()).toBeResolvedTo(
      true,
    );

    // Get drawer and workspace harnesses
    const drawerHarness = await splitViewHarness.getDrawer();
    const workspaceHarness = await splitViewHarness.getWorkspace();

    // Verify aria labels
    await expectAsync(drawerHarness.getAriaLabel()).toBeResolvedTo(
      'Transaction list',
    );
    await expectAsync(workspaceHarness.getAriaLabel()).toBeResolvedTo(
      'Transaction form',
    );
  });

  it('should display repeater items in the drawer', async () => {
    const { fixture, loader } = await setupTest();

    fixture.detectChanges();
    await fixture.whenStable();

    const splitViewHarness = await loader.getHarness(SkySplitViewHarness);
    const drawerHarness = await splitViewHarness.getDrawer();

    // Get the repeater harness from the drawer
    const repeaterHarness =
      await drawerHarness.queryHarness(SkyRepeaterHarness);
    expect(repeaterHarness).toBeTruthy();

    // Verify all items are displayed
    const repeaterItems = await repeaterHarness.getRepeaterItems();
    expect(repeaterItems.length).toBe(4);
  });

  it('should display form fields in the workspace', async () => {
    const { fixture, loader } = await setupTest();

    fixture.detectChanges();
    await fixture.whenStable();

    const splitViewHarness = await loader.getHarness(SkySplitViewHarness);
    const workspaceHarness = await splitViewHarness.getWorkspace();
    const contentHarness = await workspaceHarness.getContent();

    // Get input box harnesses
    const inputBoxes = await contentHarness.queryHarnesses(SkyInputBoxHarness);
    expect(inputBoxes.length).toBe(2);

    // Verify the input labels
    await expectAsync(inputBoxes[0].getLabelText()).toBeResolvedTo(
      'Approved amount',
    );
    await expectAsync(inputBoxes[1].getLabelText()).toBeResolvedTo('Comments');

    // Verify initial values match the first item
    const approvedAmountInput = await getInput(
      loader,
      'approved-amount-input-box',
    );
    const commentsInput = await getInput(loader, 'comments-input-box');

    await expectAsync(approvedAmountInput.getProperty('value')).toBeResolvedTo(
      '73.19',
    );
    await expectAsync(commentsInput.getProperty('value')).toBeResolvedTo('');
  });

  it('should switch active record when clicking repeater items', async () => {
    const { fixture, loader } = await setupTest();

    fixture.detectChanges();
    await fixture.whenStable();

    await clickRepeaterItem(fixture, loader, 1);

    // Verify the active record changed
    await expectAsync(getRecordDetails(loader)).toBeResolvedTo([
      '214.12',
      '5/14/2020',
      'Office Max',
      'office-max-order.png',
    ]);

    // Verify form was updated with new record data
    const approvedAmountInput = await getInput(
      loader,
      'approved-amount-input-box',
    );
    const commentsInput = await getInput(loader, 'comments-input-box');

    await expectAsync(approvedAmountInput.getProperty('value')).toBeResolvedTo(
      '214.12',
    );
    await expectAsync(commentsInput.getProperty('value')).toBeResolvedTo('');
  });

  it('should save unsaved changes before switching records when confirmed', async () => {
    const { confirmController, fixture, loader } = await setupTest();

    fixture.detectChanges();
    await fixture.whenStable();

    const commentsInput = await getInput(loader, 'comments-input-box');
    await commentsInput.sendKeys('Office supplies');

    await clickRepeaterItem(fixture, loader, 1);

    confirmController.expectOpen({
      message:
        'You have unsaved work. Would you like to save it before you change records?',
    });
    confirmController.close({ action: 'yes' });
    fixture.detectChanges();
    await fixture.whenStable();

    await expectAsync(getRecordDetails(loader)).toBeResolvedTo([
      '214.12',
      '5/14/2020',
      'Office Max',
      'office-max-order.png',
    ]);

    await clickRepeaterItem(fixture, loader, 0);

    confirmController.expectNone();
    await expectAsync(
      (await getInput(loader, 'comments-input-box')).getProperty('value'),
    ).toBeResolvedTo('Office supplies');
  });

  it('should discard unsaved changes before switching records when requested', async () => {
    const { confirmController, fixture, loader } = await setupTest();

    fixture.detectChanges();
    await fixture.whenStable();

    const commentsInput = await getInput(loader, 'comments-input-box');
    await commentsInput.sendKeys('Office supplies');

    await clickRepeaterItem(fixture, loader, 1);

    confirmController.close({ action: 'discard' });
    fixture.detectChanges();
    await fixture.whenStable();

    await expectAsync(getRecordDetails(loader)).toBeResolvedTo([
      '214.12',
      '5/14/2020',
      'Office Max',
      'office-max-order.png',
    ]);

    await clickRepeaterItem(fixture, loader, 0);

    confirmController.expectNone();
    await expectAsync(
      (await getInput(loader, 'comments-input-box')).getProperty('value'),
    ).toBeResolvedTo('');
  });
});
