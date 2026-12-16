import { HarnessLoader, TestElement } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { provideSkyMediaQueryTesting } from '@skyux/core/testing';
import { SkyInputBoxHarness } from '@skyux/forms/testing';
import { SkyDescriptionListHarness } from '@skyux/layout/testing';
import { SkyRepeaterItemHarness } from '@skyux/lists/testing';
import { SkyConfirmHarness } from '@skyux/modals/testing';
import { SkySplitViewHarness } from '@skyux/split-view/testing';

import { SplitViewBasicExampleComponent } from './example.component';

describe('Basic split view example', () => {
  async function setupTest(): Promise<{
    approvedAmountInput: TestElement;
    drawerItems: SkyRepeaterItemHarness[];
    fixture: ComponentFixture<SplitViewBasicExampleComponent>;
    loader: HarnessLoader;
  }> {
    await TestBed.configureTestingModule({
      imports: [SplitViewBasicExampleComponent],
      providers: [provideNoopSkyAnimations(), provideSkyMediaQueryTesting()],
    }).compileComponents();

    const fixture = TestBed.createComponent(SplitViewBasicExampleComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const splitViewHarness = await loader.getHarness(SkySplitViewHarness);
    const drawerHarness = await splitViewHarness.getDrawer();
    const drawerItems = await drawerHarness.queryHarnesses(
      SkyRepeaterItemHarness,
    );

    const approvedAmountInput = await (
      await loader.getHarness(
        SkyInputBoxHarness.with({ dataSkyId: 'approved-amount' }),
      )
    ).querySelector('input');

    return { approvedAmountInput, drawerItems, fixture, loader };
  }

  async function getVendorText(loader: HarnessLoader): Promise<string> {
    const content = await (
      await loader.getHarness(SkyDescriptionListHarness)
    ).getContent();

    return await content[2].getDescriptionText();
  }

  async function clickConfirmButton(
    fixture: ComponentFixture<SplitViewBasicExampleComponent>,
    text: string,
  ): Promise<void> {
    await (
      await TestbedHarnessEnvironment.documentRootLoader(fixture).getHarness(
        SkyConfirmHarness,
      )
    ).clickCustomButton({ text });
  }

  it('should show the first record in the workspace', async () => {
    const { approvedAmountInput, drawerItems, loader } = await setupTest();

    expect(drawerItems.length).toBe(4);
    await expectAsync(getVendorText(loader)).toBeResolvedTo('amazon.com');
    await expectAsync(approvedAmountInput.getProperty('value')).toBeResolvedTo(
      '73.19',
    );
  });

  it('should load the clicked record into the workspace', async () => {
    const { approvedAmountInput, drawerItems, loader } = await setupTest();

    await drawerItems[1].click();

    await expectAsync(getVendorText(loader)).toBeResolvedTo('Office Max');
    await expectAsync(approvedAmountInput.getProperty('value')).toBeResolvedTo(
      '214.12',
    );
  });

  it('should save changes before switching records when the user confirms', async () => {
    const { approvedAmountInput, drawerItems, fixture, loader } =
      await setupTest();

    await approvedAmountInput.clear();
    await approvedAmountInput.sendKeys('70');

    await drawerItems[1].click();
    await clickConfirmButton(fixture, 'Yes');

    await expectAsync(getVendorText(loader)).toBeResolvedTo('Office Max');

    await drawerItems[0].click();
    await expectAsync(approvedAmountInput.getProperty('value')).toBeResolvedTo(
      '70',
    );
  });

  it('should discard changes before switching records when the user declines', async () => {
    const { approvedAmountInput, drawerItems, fixture, loader } =
      await setupTest();

    await approvedAmountInput.clear();
    await approvedAmountInput.sendKeys('70');

    await drawerItems[1].click();
    await clickConfirmButton(fixture, 'Discard changes');

    await expectAsync(getVendorText(loader)).toBeResolvedTo('Office Max');

    await drawerItems[0].click();
    await expectAsync(approvedAmountInput.getProperty('value')).toBeResolvedTo(
      '73.19',
    );
  });
});
