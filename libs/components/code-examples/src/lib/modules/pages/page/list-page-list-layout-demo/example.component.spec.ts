import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  SkyAgGridWrapperHarness,
  provideSkyAgGridTesting,
} from '@skyux/ag-grid/testing';
import {
  SkyHelpTestingController,
  SkyHelpTestingModule,
} from '@skyux/core/testing';
import { SkyPageHarness } from '@skyux/pages/testing';
import { SkyDropdownHarness } from '@skyux/popovers/testing';

import { PagesPageListPageListLayoutExampleComponent } from './example.component';

describe('List page list layout example', () => {
  async function setupTest(): Promise<{
    pageHarness: SkyPageHarness;
    fixture: ComponentFixture<PagesPageListPageListLayoutExampleComponent>;
    helpController: SkyHelpTestingController;
    loader: HarnessLoader;
  }> {
    const fixture = TestBed.createComponent(
      PagesPageListPageListLayoutExampleComponent,
    );

    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);
    const pageHarness = await loader.getHarness(SkyPageHarness);
    const helpController = TestBed.inject(SkyHelpTestingController);

    return { pageHarness, fixture, helpController, loader };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        PagesPageListPageListLayoutExampleComponent,
        SkyHelpTestingModule,
      ],
      providers: [provideSkyAgGridTesting()],
    });
  });

  it('should have a list layout', async () => {
    const { pageHarness } = await setupTest();

    await expectAsync(pageHarness.getLayout()).toBeResolvedTo('list');
  });

  it('should have the correct page header text', async () => {
    const { pageHarness } = await setupTest();

    const pageHeaderHarness = await pageHarness.getPageHeader();

    await expectAsync(pageHeaderHarness.getPageTitle()).toBeResolvedTo(
      'Dashboards',
    );
  });

  it('should have the correct help key', async () => {
    const { helpController } = await setupTest();

    helpController.expectCurrentHelpKey('example-help');
  });

  it('should show a link and context menu for each dashboard', async () => {
    const { fixture, loader } = await setupTest();

    const gridHarness = await loader.getHarness(SkyAgGridWrapperHarness);
    await gridHarness.waitUntilRendered();
    fixture.detectChanges();
    await fixture.whenStable();

    const links = Array.from(
      (
        fixture.nativeElement as HTMLElement
      ).querySelectorAll<HTMLAnchorElement>(
        'app-dashboard-link-cell-renderer a',
      ),
    );
    expect(links.map((link) => link.textContent)).toEqual([
      'Cash Flow Tracker',
      'Accounts Receivable Dashboard',
      'Accounts Payable Dashboard',
      'Budget vs. Actual',
      'Balance Sheet - New',
      'Debt Management',
    ]);
    expect(links[0].getAttribute('aria-label')).toBe(
      'View dashboard details for Cash Flow Tracker',
    );

    const contextMenus = await (
      await loader.getChildLoader('sky-ag-grid-wrapper')
    ).getAllHarnesses(SkyDropdownHarness);
    await expectAsync(contextMenus[0].getAriaLabel()).toBeResolvedTo(
      'context menu for Cash Flow Tracker',
    );
  });
});
