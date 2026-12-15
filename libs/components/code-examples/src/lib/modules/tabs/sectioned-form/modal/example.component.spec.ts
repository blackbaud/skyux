import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkyBreakpoint, provideNoopSkyAnimations } from '@skyux/core';
import {
  SkyMediaQueryTestingController,
  provideSkyMediaQueryTesting,
} from '@skyux/core/testing';
import { SkyButtonHarness, SkyInputBoxHarness } from '@skyux/forms/testing';
import { SkyStatusIndicatorHarness } from '@skyux/indicators/testing';
import { SkyModalHarness } from '@skyux/modals/testing';
import { SkySectionedFormHarness } from '@skyux/tabs/testing';

import { TabsSectionedFormModalExampleComponent } from './example.component';

describe('Sectioned form in a modal example', () => {
  async function setupTest(breakpoint: SkyBreakpoint = 'lg'): Promise<{
    loader: HarnessLoader;
    modalHarness: SkyModalHarness;
    sectionedFormHarness: SkySectionedFormHarness;
    fixture: ComponentFixture<TabsSectionedFormModalExampleComponent>;
  }> {
    await TestBed.configureTestingModule({
      imports: [TabsSectionedFormModalExampleComponent],
      providers: [provideNoopSkyAnimations(), provideSkyMediaQueryTesting()],
    }).compileComponents();
    const fixture = TestBed.createComponent(
      TabsSectionedFormModalExampleComponent,
    );

    // Pin the breakpoint so the sectioned form layout doesn't depend on the
    // test runner's window size. Wide breakpoints render the side-by-side
    // layout (and apply `tabWidth`).
    TestBed.inject(SkyMediaQueryTestingController).setBreakpoint(breakpoint);

    await (
      await TestbedHarnessEnvironment.loader(fixture).getHarness(
        SkyButtonHarness,
      )
    ).click();

    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);
    const modalHarness = await loader.getHarness(SkyModalHarness);
    const sectionedFormHarness: SkySectionedFormHarness =
      await loader.getHarness(
        SkySectionedFormHarness.with({ dataSkyId: 'modal-sectioned-form' }),
      );

    return { loader, modalHarness, sectionedFormHarness, fixture };
  }

  it('should set up the sectioned form', async () => {
    const { modalHarness, sectionedFormHarness } = await setupTest();

    await expectAsync(sectionedFormHarness.getTabWidth()).toBeResolvedTo(
      'auto',
    );
    await expectAsync(modalHarness.getHeadingText()).toBeResolvedTo(
      'Sectioned form — Index: 1',
    );

    let activeSection = await sectionedFormHarness.getActiveSection();
    await expectAsync(activeSection?.getSectionHeading()).toBeResolvedTo(
      'Addresses',
    );
    await expectAsync(activeSection?.getSectionItemCount()).toBeResolvedTo(2);

    await (
      await sectionedFormHarness.getSection({
        sectionHeading: 'Basic information',
      })
    ).click();

    await expectAsync(activeSection?.isActive()).toBeResolvedTo(false);

    activeSection = await sectionedFormHarness.getActiveSection();
    await expectAsync(activeSection?.getSectionHeading()).toBeResolvedTo(
      'Basic information',
    );
    await expectAsync(modalHarness.getHeadingText()).toBeResolvedTo(
      'Sectioned form — Index: 0',
    );

    const activeContent = await sectionedFormHarness.getActiveSectionContent();

    const idField = await (
      await activeContent?.queryHarness(
        SkyInputBoxHarness.with({ dataSkyId: 'id-field' }),
      )
    )?.querySelector('input');

    await expectAsync(idField?.getProperty('value')).toBeResolvedTo('5324901');
  });

  it('should show an error when the ID is not numeric', async () => {
    const { sectionedFormHarness } = await setupTest();

    await (
      await sectionedFormHarness.getSection({
        sectionHeading: 'Basic information',
      })
    ).click();

    const idInputBox = await (
      await sectionedFormHarness.getActiveSectionContent()
    )?.queryHarness(SkyInputBoxHarness.with({ dataSkyId: 'id-field' }));
    const idField = await idInputBox?.querySelector('input');

    await expectAsync(
      idInputBox?.queryHarnesses(SkyStatusIndicatorHarness),
    ).toBeResolvedTo([]);

    await idField?.clear();
    await idField?.sendKeys('abc');

    const [errorIndicator] =
      (await idInputBox?.queryHarnesses(SkyStatusIndicatorHarness)) ?? [];
    await expectAsync(errorIndicator?.getText()).toBeResolvedTo(
      'Enter a valid value.',
    );

    await idField?.clear();
    await idField?.sendKeys('123');

    await expectAsync(
      idInputBox?.queryHarnesses(SkyStatusIndicatorHarness),
    ).toBeResolvedTo([]);
  });

  it('should show a button to return to the sections on small screens', async () => {
    const { loader, sectionedFormHarness } = await setupTest('xs');

    // The active section's content is shown in place of the sections.
    await (
      await loader.getHarness(
        SkyButtonHarness.with({ dataSkyId: 'show-sections-button' }),
      )
    ).click();

    await expectAsync(
      loader.getHarnessOrNull(
        SkyButtonHarness.with({ dataSkyId: 'show-sections-button' }),
      ),
    ).toBeResolvedTo(null);

    await (
      await sectionedFormHarness.getSection({
        sectionHeading: 'Basic information',
      })
    ).click();

    const showSectionsButton = await loader.getHarness(
      SkyButtonHarness.with({ dataSkyId: 'show-sections-button' }),
    );
    await expectAsync(showSectionsButton.getLabelText()).toBeResolvedTo(
      'Show sections',
    );
  });
});
