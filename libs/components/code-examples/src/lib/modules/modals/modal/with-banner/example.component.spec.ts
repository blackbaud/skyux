import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness } from '@skyux/forms/testing';
import { SkyModalHarness } from '@skyux/modals/testing';

import { ModalsModalBasicWithBannerExampleComponent } from './example.component';

describe('Modal with banner', () => {
  async function setupTest(): Promise<{
    fixture: ComponentFixture<ModalsModalBasicWithBannerExampleComponent>;
    modalHarness: SkyModalHarness;
  }> {
    const fixture = TestBed.createComponent(
      ModalsModalBasicWithBannerExampleComponent,
    );

    const openButton =
      await TestbedHarnessEnvironment.loader(fixture).getHarness(
        SkyButtonHarness,
      );

    await openButton.click();

    const modalHarness = await TestbedHarnessEnvironment.documentRootLoader(
      fixture,
    ).getHarness(
      SkyModalHarness.with({ dataSkyId: 'modal-with-banner-example' }),
    );

    return { fixture, modalHarness };
  }

  async function getModalCount(
    fixture: ComponentFixture<ModalsModalBasicWithBannerExampleComponent>,
  ): Promise<number> {
    const modals = await TestbedHarnessEnvironment.documentRootLoader(
      fixture,
    ).getAllHarnesses(
      SkyModalHarness.with({ dataSkyId: 'modal-with-banner-example' }),
    );

    return modals.length;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ModalsModalBasicWithBannerExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should mark the open button as opening a dialog', async () => {
    const fixture = TestBed.createComponent(
      ModalsModalBasicWithBannerExampleComponent,
    );
    const openButton =
      await TestbedHarnessEnvironment.loader(fixture).getHarness(
        SkyButtonHarness,
      );

    await expectAsync(openButton.getAriaHasPopup()).toBeResolvedTo('dialog');
  });

  it('should open a modal with a banner image', async () => {
    const { modalHarness } = await setupTest();

    await expectAsync(modalHarness.getHeadingText()).toBeResolvedTo(
      'New feature: Modal with banner support',
    );

    const banner = await modalHarness.getBanner();

    expect(banner).not.toBeNull();
    expect(await banner?.getImageSrc()).toMatch(
      /^data:image\/svg\+xml;base64,/,
    );

    await expectAsync((await modalHarness.host()).text()).toBeResolvedTo(
      jasmine.stringContaining(
        'Modals can now display a banner that extends the full width',
      ),
    );
  });

  it('should close the modal when the close button is clicked', async () => {
    const { fixture } = await setupTest();

    const closeButton = await TestbedHarnessEnvironment.documentRootLoader(
      fixture,
    ).getHarness(SkyButtonHarness.with({ dataSkyId: 'modal-close-button' }));

    await closeButton.click();
    fixture.detectChanges();
    await fixture.whenStable();

    await expectAsync(getModalCount(fixture)).toBeResolvedTo(0);
  });

  it('should close any open modal when the example is destroyed', async () => {
    const { fixture } = await setupTest();

    await expectAsync(getModalCount(fixture)).toBeResolvedTo(1);

    fixture.destroy();
    await fixture.whenStable();

    // Harness loaders can't be used after their fixture is destroyed.
    expect(document.querySelector('sky-modal')).toBeNull();
  });
});
