import { HarnessLoader, TestElement } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  SkyHelpTestingController,
  SkyHelpTestingModule,
} from '@skyux/core/testing';
import { SkyInputBoxHarness } from '@skyux/forms/testing';
import { SkyDescriptionListHarness } from '@skyux/layout/testing';
import { SkyRepeaterHarness } from '@skyux/lists/testing';
import {
  SkyConfirmTestingController,
  SkyConfirmTestingModule,
} from '@skyux/modals/testing';
import { SkyPageHarness } from '@skyux/pages/testing';

import { PagesPageSplitViewPageFitLayoutExampleComponent } from './example.component';

describe('Split view page fit layout example', () => {
  async function setupTest(): Promise<{
    confirmController: SkyConfirmTestingController;
    pageHarness: SkyPageHarness;
    fixture: ComponentFixture<PagesPageSplitViewPageFitLayoutExampleComponent>;
    helpController: SkyHelpTestingController;
    loader: HarnessLoader;
  }> {
    const fixture = TestBed.createComponent(
      PagesPageSplitViewPageFitLayoutExampleComponent,
    );

    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);
    const pageHarness = await loader.getHarness(SkyPageHarness);
    const helpController = TestBed.inject(SkyHelpTestingController);
    const confirmController = TestBed.inject(SkyConfirmTestingController);

    return { confirmController, pageHarness, fixture, helpController, loader };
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
    fixture: ComponentFixture<PagesPageSplitViewPageFitLayoutExampleComponent>,
    loader: HarnessLoader,
    index: number,
  ): Promise<void> {
    const repeaterHarness = await loader.getHarness(SkyRepeaterHarness);
    const repeaterItems = await repeaterHarness.getRepeaterItems();

    await repeaterItems[index].click();
    fixture.detectChanges();
    await fixture.whenStable();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        PagesPageSplitViewPageFitLayoutExampleComponent,
        SkyConfirmTestingModule,
        SkyHelpTestingModule,
      ],
      providers: [provideRouter([])],
    });
  });

  it('should have a fit layout', async () => {
    const { pageHarness, fixture } = await setupTest();

    fixture.detectChanges();

    await expectAsync(pageHarness.getLayout()).toBeResolvedTo('fit');
  });

  it('should have the correct help key', async () => {
    const { helpController } = await setupTest();

    helpController.expectCurrentHelpKey('example-help');
  });

  it('should show the clicked record in the workspace', async () => {
    const { fixture, loader } = await setupTest();

    await expectAsync(getRecordDetails(loader)).toBeResolvedTo([
      '73.19',
      '5/13/2020',
      'amazon.com',
      'amzn-office-supply-order-5-13-19.png',
    ]);

    await clickRepeaterItem(fixture, loader, 1);

    await expectAsync(getRecordDetails(loader)).toBeResolvedTo([
      '214.12',
      '5/14/2020',
      'Office Max',
      'office-max-order.png',
    ]);
    await expectAsync(
      (await getInput(loader, 'approved-amount-input-box')).getProperty(
        'value',
      ),
    ).toBeResolvedTo('214.12');
  });

  it('should save unsaved changes before switching records when confirmed', async () => {
    const { confirmController, fixture, loader } = await setupTest();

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
});
