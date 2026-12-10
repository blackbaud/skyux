import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkyColorpickerHarness } from '@skyux/colorpicker/testing';
import { provideNoopSkyAnimations } from '@skyux/core';

import { ColorpickerInitialColorExample } from './example';

describe('Colorpicker initial color example', () => {
  async function setupTest(): Promise<{
    fixture: ComponentFixture<ColorpickerInitialColorExample>;
    harness: SkyColorpickerHarness;
  }> {
    const fixture = TestBed.createComponent(ColorpickerInitialColorExample);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const harness = await loader.getHarness(
      SkyColorpickerHarness.with({ dataSkyId: 'background-color' }),
    );

    fixture.detectChanges();
    await fixture.whenStable();

    return { fixture, harness };
  }

  async function applyPresetColor(
    harness: SkyColorpickerHarness,
    swatchHex: string,
  ): Promise<void> {
    await harness.clickColorpickerButton();
    const dropdown = await harness.getColorpickerDropdown();
    await dropdown.clickPresetColorSwatch(swatchHex);
    await dropdown.clickApplyButton();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ColorpickerInitialColorExample],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should apply the color the user selects', async () => {
    const { fixture, harness } = await setupTest();

    await applyPresetColor(harness, '#BD4040');

    expect(fixture.componentInstance.backgroundColor.value?.hex).toBe(
      '#bd4040',
    );
  });

  it('should return to the initial color when the user resets the colorpicker', async () => {
    const { fixture, harness } = await setupTest();

    await applyPresetColor(harness, '#BD4040');
    await harness.clickResetButton();

    expect(fixture.componentInstance.backgroundColor.value?.hex).toBe(
      '#3486ba',
    );
  });
});
