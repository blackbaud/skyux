import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness } from '@skyux/forms/testing';
import { SkyInlineDeleteHarness } from '@skyux/layout/testing';

import { LayoutInlineDeleteCustomExampleComponent } from './example.component';

describe('Custom component inline delete example', () => {
  async function setupTest(): Promise<{
    deleteHarness: SkyInlineDeleteHarness;
    fixture: ComponentFixture<LayoutInlineDeleteCustomExampleComponent>;
    loader: HarnessLoader;
  }> {
    TestBed.configureTestingModule({
      imports: [LayoutInlineDeleteCustomExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });
    const fixture = TestBed.createComponent(
      LayoutInlineDeleteCustomExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const deleteTrigger = await loader.getHarness(
      SkyButtonHarness.with({ dataSkyId: 'delete-trigger' }),
    );
    await deleteTrigger.click();

    const deleteHarness = await loader.getHarness(
      SkyInlineDeleteHarness.with({ dataSkyId: 'inline-delete-custom' }),
    );

    return { deleteHarness, fixture, loader };
  }

  it('should mark delete as pending when the delete button is clicked', async () => {
    const { deleteHarness } = await setupTest();

    await deleteHarness.clickDeleteButton();
    await expectAsync(deleteHarness.isPending()).toBeResolvedTo(true);
  });

  it('should hide the inline delete when the deletion finishes', async () => {
    const { deleteHarness, fixture, loader } = await setupTest();
    const alertSpy = spyOn(window, 'alert');

    jasmine.clock().install();
    try {
      await deleteHarness.clickDeleteButton();
      jasmine.clock().tick(3000);
    } finally {
      jasmine.clock().uninstall();
    }
    await fixture.whenStable();

    expect(alertSpy).toHaveBeenCalled();
    await expectAsync(
      loader.getHarnessOrNull(SkyInlineDeleteHarness),
    ).toBeResolvedTo(null);
  });

  it('should hide the inline delete when the deletion is canceled', async () => {
    const { deleteHarness, loader } = await setupTest();

    await deleteHarness.clickCancelButton();

    await expectAsync(
      loader.getHarnessOrNull(SkyInlineDeleteHarness),
    ).toBeResolvedTo(null);
  });
});
