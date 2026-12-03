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

  function getSelectedHex(
    fixture: ComponentFixture<ColorpickerInitialColorExample>,
  ): string | undefined {
    const value = fixture.componentInstance.backgroundColor.value;

    return typeof value === 'string' ? value : value?.hex;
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

  it('should start with the initial color', async () => {
    const { fixture } = await setupTest();

    expect(getSelectedHex(fixture)).toBe('#3486ba');
  });

  it('should apply the color the user selects', async () => {
    const { fixture, harness } = await setupTest();

    await applyPresetColor(harness, '#BD4040');

    expect(getSelectedHex(fixture)).toBe('#bd4040');
  });

  it('should return to the initial color when the user resets the colorpicker', async () => {
    const { fixture, harness } = await setupTest();

    await applyPresetColor(harness, '#BD4040');
    await harness.clickResetButton();

    expect(getSelectedHex(fixture)).toBe('#3486ba');
  });
});
