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
import { SkyPageHarness } from '@skyux/pages/testing';
import { SkyDropdownHarness } from '@skyux/popovers/testing';
import { SkyTabsetHarness } from '@skyux/tabs/testing';

import { AttachmentLinkCellRendererHarness } from './attachment-link-cell-renderer-harness';
import { PagesPageRecordPageTabsLayoutExampleComponent } from './example.component';

describe('Record page tabs layout example', () => {
  async function setupTest(): Promise<{
    pageHarness: SkyPageHarness;
    fixture: ComponentFixture<PagesPageRecordPageTabsLayoutExampleComponent>;
    helpController: SkyHelpTestingController;
    loader: HarnessLoader;
  }> {
    const fixture = TestBed.createComponent(
      PagesPageRecordPageTabsLayoutExampleComponent,
    );

    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);
    const pageHarness = await loader.getHarness(SkyPageHarness);
    const helpController = TestBed.inject(SkyHelpTestingController);

    return { pageHarness, fixture, helpController, loader };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        PagesPageRecordPageTabsLayoutExampleComponent,
        SkyHelpTestingModule,
      ],
      providers: [provideRouter([]), provideSkyAgGridTesting()],
    });
  });

  it('should have a tabs layout', async () => {
    const { pageHarness, fixture } = await setupTest();

    fixture.detectChanges();

    await expectAsync(pageHarness.getLayout()).toBeResolvedTo('tabs');
  });

  it('should have the correct page header text', async () => {
    const { pageHarness } = await setupTest();

    const pageHeaderHarness = await pageHarness.getPageHeader();

    await expectAsync(pageHeaderHarness.getPageTitle()).toBeResolvedTo(
      'Charlene Conners',
    );
  });

  it('should have the correct help key', async () => {
    const { helpController } = await setupTest();

    helpController.expectCurrentHelpKey('example-help');
  });

  it('should show the attachments grid when the "Attachments" tab is selected', async () => {
    const { fixture, loader } = await setupTest();

    await expectAsync(
      loader.getHarnessOrNull(SkyAgGridWrapperHarness),
    ).toBeResolvedTo(null);

    const tabsetHarness = await loader.getHarness(SkyTabsetHarness);
    await tabsetHarness.clickTabButton('Attachments');

    const gridHarness = await loader.getHarness(SkyAgGridWrapperHarness);
    await gridHarness.waitUntilRendered();

    fixture.detectChanges();
    await fixture.whenStable();

    const links = await loader.getAllHarnesses(
      AttachmentLinkCellRendererHarness,
    );

    await expectAsync(
      Promise.all(links.map((link) => link.getText())),
    ).toBeResolvedTo(['Agreement.pdf', 'Appendix.pdf']);

    await expectAsync(links[0].getAriaLabel()).toBeResolvedTo(
      'View attachment details for Agreement.pdf',
    );

    const contextMenus = await (
      await loader.getChildLoader('sky-ag-grid-wrapper')
    ).getAllHarnesses(SkyDropdownHarness);

    await expectAsync(contextMenus[0].getAriaLabel()).toBeResolvedTo(
      'context menu for Agreement.pdf',
    );
  });
});
