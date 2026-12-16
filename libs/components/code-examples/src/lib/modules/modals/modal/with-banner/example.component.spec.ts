import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness } from '@skyux/forms/testing';
import { SkyModalHarness } from '@skyux/modals/testing';

import { ModalsModalBasicWithBannerExampleComponent } from './example.component';

describe('Modal with banner', () => {
  async function setupTest(): Promise<{
    fixture: ComponentFixture<ModalsModalBasicWithBannerExampleComponent>;
    openButton: SkyButtonHarness;
  }> {
    const fixture = TestBed.createComponent(
      ModalsModalBasicWithBannerExampleComponent,
    );

    const openButton =
      await TestbedHarnessEnvironment.loader(fixture).getHarness(
        SkyButtonHarness,
      );

    return { fixture, openButton };
  }

  async function getModals(
    fixture: ComponentFixture<ModalsModalBasicWithBannerExampleComponent>,
  ): Promise<SkyModalHarness[]> {
    return await TestbedHarnessEnvironment.documentRootLoader(
      fixture,
    ).getAllHarnesses(
      SkyModalHarness.with({ dataSkyId: 'modal-with-banner-example' }),
    );
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ModalsModalBasicWithBannerExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should mark the open button as opening a dialog', async () => {
    const { openButton } = await setupTest();

    await expectAsync(openButton.getAriaHasPopup()).toBeResolvedTo('dialog');
  });

  it('should open a modal with a banner image', async () => {
    const { fixture, openButton } = await setupTest();

    await openButton.click();

    const [modalHarness] = await getModals(fixture);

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
    const { fixture, openButton } = await setupTest();

    await openButton.click();

    const closeButton = await TestbedHarnessEnvironment.documentRootLoader(
      fixture,
    ).getHarness(SkyButtonHarness.with({ dataSkyId: 'modal-close-button' }));

    await closeButton.click();
    fixture.detectChanges();
    await fixture.whenStable();

    await expectAsync(getModals(fixture)).toBeResolvedTo([]);
  });

  it('should close any open modal when the example is destroyed', async () => {
    const { fixture, openButton } = await setupTest();

    await openButton.click();

    expect((await getModals(fixture)).length).toBe(1);

    fixture.destroy();
    await fixture.whenStable();

    // Harness loaders can't be used after their fixture is destroyed.
    expect(document.querySelector('sky-modal')).toBeNull();
  });
});
