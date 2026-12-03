import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  SkyAgGridWrapperHarness,
  provideSkyAgGridTesting,
} from '@skyux/ag-grid/testing';
import {
  SkyHelpTestingController,
  SkyHelpTestingModule,
} from '@skyux/core/testing';
import { SkyListSummaryItemHarness } from '@skyux/lists/testing';
import { SkyPageHarness } from '@skyux/pages/testing';
import { SkyDropdownHarness } from '@skyux/popovers/testing';
import { SkyTabsetHarness } from '@skyux/tabs/testing';

import { PagesPageListPageTabsLayoutExampleComponent } from './example.component';

describe('List page tabs layout example', () => {
  async function setupTest(): Promise<{
    pageHarness: SkyPageHarness;
    fixture: ComponentFixture<PagesPageListPageTabsLayoutExampleComponent>;
    helpController: SkyHelpTestingController;
    loader: HarnessLoader;
  }> {
    const fixture = TestBed.createComponent(
      PagesPageListPageTabsLayoutExampleComponent,
    );

    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);
    const pageHarness = await loader.getHarness(SkyPageHarness);
    const helpController = TestBed.inject(SkyHelpTestingController);

    return { pageHarness, fixture, helpController, loader };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        PagesPageListPageTabsLayoutExampleComponent,
        SkyHelpTestingModule,
      ],
      providers: [provideRouter([]), provideSkyAgGridTesting()],
    });
  });

  it('should have a tabs layout', async () => {
    const { pageHarness } = await setupTest();

    await expectAsync(pageHarness.getLayout()).toBeResolvedTo('tabs');
  });

  it('should have the correct page header text', async () => {
    const { pageHarness } = await setupTest();

    const pageHeaderHarness = await pageHarness.getPageHeader();

    await expectAsync(pageHeaderHarness.getPageTitle()).toBeResolvedTo(
      'Contacts',
    );
  });

  it('should have the correct help key', async () => {
    const { helpController } = await setupTest();

    helpController.expectCurrentHelpKey('example-help');
  });

  async function waitForGrid(
    fixture: ComponentFixture<PagesPageListPageTabsLayoutExampleComponent>,
    loader: HarnessLoader,
  ): Promise<void> {
    const gridHarness = await loader.getHarness(SkyAgGridWrapperHarness);
    await gridHarness.waitUntilRendered();
    fixture.detectChanges();
    await fixture.whenStable();
  }

  function getContactLinks(
    fixture: ComponentFixture<PagesPageListPageTabsLayoutExampleComponent>,
  ): HTMLAnchorElement[] {
    return Array.from(
      (
        fixture.nativeElement as HTMLElement
      ).querySelectorAll<HTMLAnchorElement>('app-contact-link-cell-renderer a'),
    );
  }

  it('should show a link and context menu for each of my contacts', async () => {
    const { fixture, loader } = await setupTest();

    await waitForGrid(fixture, loader);

    const summaryItem = await loader.getHarness(
      SkyListSummaryItemHarness.with({ labelText: 'Contacts' }),
    );
    await expectAsync(summaryItem.getValueText()).toBeResolvedTo('6');

    const links = getContactLinks(fixture);
    expect(links.length).toBe(6);
    expect(links[0].textContent).toBe('Wonda Lumpkin');
    expect(links[0].getAttribute('aria-label')).toBe(
      'View contact details for Wonda Lumpkin',
    );

    const contextMenus = await (
      await loader.getChildLoader('sky-ag-grid-wrapper')
    ).getAllHarnesses(SkyDropdownHarness);
    await expectAsync(contextMenus[0].getAriaLabel()).toBeResolvedTo(
      'context menu for Wonda Lumpkin',
    );
  });

  it('should show all contacts when the "All contacts" tab is selected', async () => {
    const { fixture, loader } = await setupTest();

    const tabsetHarness = await loader.getHarness(SkyTabsetHarness);
    await tabsetHarness.clickTabButton('All contacts');
    await waitForGrid(fixture, loader);

    const summaryItem = await loader.getHarness(
      SkyListSummaryItemHarness.with({ labelText: 'Contacts' }),
    );
    await expectAsync(summaryItem.getValueText()).toBeResolvedTo('11');
    expect(getContactLinks(fixture).length).toBe(11);
  });
});
