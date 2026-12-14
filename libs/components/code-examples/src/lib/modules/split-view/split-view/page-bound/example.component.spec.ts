import { HarnessLoader, TestElement } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import {
  SkyMediaQueryTestingController,
  provideSkyMediaQueryTesting,
} from '@skyux/core/testing';
import { SkyInputBoxHarness } from '@skyux/forms/testing';
import { SkyAlertHarness } from '@skyux/indicators/testing';
import { SkyDescriptionListHarness } from '@skyux/layout/testing';
import { SkyRepeaterItemHarness } from '@skyux/lists/testing';
import { SkyConfirmHarness } from '@skyux/modals/testing';
import { SkySplitViewHarness } from '@skyux/split-view/testing';

import { SplitViewPageBoundExampleComponent } from './example.component';

describe('Split view example', () => {
  async function setupTest(options: { dataSkyId?: string } = {}): Promise<{
    splitViewHarness: SkySplitViewHarness;
    mediaQueryController: SkyMediaQueryTestingController;
    fixture: ComponentFixture<SplitViewPageBoundExampleComponent>;
    loader: HarnessLoader;
  }> {
    await TestBed.configureTestingModule({
      imports: [SplitViewPageBoundExampleComponent],
      providers: [provideNoopSkyAnimations(), provideSkyMediaQueryTesting()],
    }).compileComponents();

    const mediaQueryController = TestBed.inject(SkyMediaQueryTestingController);

    const fixture = TestBed.createComponent(SplitViewPageBoundExampleComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const splitViewHarness: SkySplitViewHarness = options.dataSkyId
      ? await loader.getHarness(
          SkySplitViewHarness.with({ dataSkyId: options.dataSkyId }),
        )
      : await loader.getHarness(SkySplitViewHarness);

    return { splitViewHarness, mediaQueryController, fixture, loader };
  }

  async function getDrawerItems(
    splitViewHarness: SkySplitViewHarness,
  ): Promise<SkyRepeaterItemHarness[]> {
    const drawerHarness = await splitViewHarness.getDrawer();

    return await drawerHarness.queryHarnesses(SkyRepeaterItemHarness);
  }

  async function getApprovedAmountInput(
    loader: HarnessLoader,
  ): Promise<TestElement> {
    return await (
      await loader.getHarness(
        SkyInputBoxHarness.with({ dataSkyId: 'approved-amount' }),
      )
    ).querySelector('input');
  }

  async function getVendorText(loader: HarnessLoader): Promise<string> {
    const content = await (
      await loader.getHarness(SkyDescriptionListHarness)
    ).getContent();

    return await content[2].getDescriptionText();
  }

  it('should set up split view component and children', async () => {
    const { splitViewHarness, fixture } = await setupTest();
    fixture.detectChanges();
    await fixture.whenStable();

    // validate parent split view properties
    await expectAsync(splitViewHarness.getDockType()).toBeResolvedTo('fill');
    await expectAsync(splitViewHarness.getDrawerIsVisible()).toBeResolvedTo(
      true,
    );
    await expectAsync(splitViewHarness.getWorkspaceIsVisible()).toBeResolvedTo(
      true,
    );

    // query for drawer and workspace child components and validate properties
    const drawerHarness = await splitViewHarness.getDrawer();
    const workspaceHarness = await splitViewHarness.getWorkspace();

    await expectAsync(drawerHarness.getAriaLabel()).toBeResolvedTo(
      'Transaction list',
    );
    await expectAsync(workspaceHarness.getAriaLabel()).toBeResolvedTo(
      'Transaction form',
    );

    // query for content and footer child components and their child elements
    const contentHarness = await workspaceHarness.getContent();
    const footerHarness = await workspaceHarness.getFooter();

    await expectAsync(
      contentHarness?.queryHarnesses(SkyInputBoxHarness),
    ).toBeResolved();
    await expectAsync(
      footerHarness?.querySelector('sky-summary-action-bar-primary-action'),
    ).toBeResolved();
  });

  it('should switch between views in responsive mode', async () => {
    const { splitViewHarness, mediaQueryController, fixture } =
      await setupTest();

    // set XS breakpoint to force split view into responsive mode
    mediaQueryController.setBreakpoint('xs');

    fixture.detectChanges();
    await fixture.whenStable();

    await expectAsync(splitViewHarness.getDrawerIsVisible()).toBeResolvedTo(
      false,
    );
    await expectAsync(splitViewHarness.getWorkspaceIsVisible()).toBeResolvedTo(
      true,
    );
    await expectAsync(splitViewHarness.getBackButtonText()).toBeResolvedTo(
      'Back to list',
    );

    // switch to drawer view
    await splitViewHarness.openDrawer();

    fixture.detectChanges();
    await fixture.whenStable();

    await expectAsync(splitViewHarness.getDrawerIsVisible()).toBeResolvedTo(
      true,
    );
    await expectAsync(splitViewHarness.getWorkspaceIsVisible()).toBeResolvedTo(
      false,
    );

    const drawerHarness = await splitViewHarness.getDrawer();
    const drawerItems = await drawerHarness.queryHarnesses(
      SkyRepeaterItemHarness,
    );

    // switch back to workspace view
    await drawerItems[3].click();

    fixture.detectChanges();
    await fixture.whenStable();

    await expectAsync(splitViewHarness.getDrawerIsVisible()).toBeResolvedTo(
      false,
    );
    await expectAsync(splitViewHarness.getWorkspaceIsVisible()).toBeResolvedTo(
      true,
    );
  });

  it('should load the clicked record into the workspace', async () => {
    const { splitViewHarness, loader } = await setupTest();

    await expectAsync(getVendorText(loader)).toBeResolvedTo('amazon.com');

    await (await getDrawerItems(splitViewHarness))[3].click();

    await expectAsync(getVendorText(loader)).toBeResolvedTo(
      'Fresh Catering, LLC',
    );
    await expectAsync(
      (await getApprovedAmountInput(loader)).getProperty('value'),
    ).toBeResolvedTo('1500');
  });

  it('should save changes before switching records when the user confirms', async () => {
    const { splitViewHarness, fixture, loader } = await setupTest();
    const drawerItems = await getDrawerItems(splitViewHarness);

    await expectAsync(loader.hasHarness(SkyAlertHarness)).toBeResolvedTo(true);

    // Approve the full amount of the only unapproved transaction.
    await drawerItems[7].click();
    const approvedAmountInput = await getApprovedAmountInput(loader);
    await approvedAmountInput.clear();
    await approvedAmountInput.sendKeys('92.55');

    await drawerItems[0].click();
    await (
      await TestbedHarnessEnvironment.documentRootLoader(fixture).getHarness(
        SkyConfirmHarness,
      )
    ).clickCustomButton({ text: 'Yes' });

    await expectAsync(getVendorText(loader)).toBeResolvedTo('amazon.com');
    await expectAsync(loader.hasHarness(SkyAlertHarness)).toBeResolvedTo(false);

    await drawerItems[7].click();
    await expectAsync(approvedAmountInput.getProperty('value')).toBeResolvedTo(
      '92.55',
    );
  });

  it('should discard changes before switching records when the user declines', async () => {
    const { splitViewHarness, fixture, loader } = await setupTest();
    const drawerItems = await getDrawerItems(splitViewHarness);

    await drawerItems[7].click();
    const approvedAmountInput = await getApprovedAmountInput(loader);
    await approvedAmountInput.clear();
    await approvedAmountInput.sendKeys('92.55');

    await drawerItems[0].click();
    await (
      await TestbedHarnessEnvironment.documentRootLoader(fixture).getHarness(
        SkyConfirmHarness,
      )
    ).clickCustomButton({ text: 'Discard changes' });

    await expectAsync(getVendorText(loader)).toBeResolvedTo('amazon.com');
    await expectAsync(loader.hasHarness(SkyAlertHarness)).toBeResolvedTo(true);

    await drawerItems[7].click();
    await expectAsync(approvedAmountInput.getProperty('value')).toBeResolvedTo(
      '0',
    );
  });
});
