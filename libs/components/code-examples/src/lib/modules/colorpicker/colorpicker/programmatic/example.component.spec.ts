import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkyColorpickerHarness } from '@skyux/colorpicker/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness } from '@skyux/forms/testing';

import { ColorpickerProgrammaticExampleComponent } from './example.component';

describe('Programmatic colorpicker example', () => {
  async function setupTest(): Promise<{
    colorpickerHarness: SkyColorpickerHarness;
    openButtonHarness: SkyButtonHarness;
    resetButtonHarness: SkyButtonHarness;
    toggleResetButtonHarness: SkyButtonHarness;
    fixture: ComponentFixture<ColorpickerProgrammaticExampleComponent>;
  }> {
    const fixture = TestBed.createComponent(
      ColorpickerProgrammaticExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const colorpickerHarness = await loader.getHarness(
      SkyColorpickerHarness.with({ dataSkyId: 'favorite-color' }),
    );
    const openButtonHarness = await loader.getHarness(
      SkyButtonHarness.with({ dataSkyId: 'open-colorpicker' }),
    );
    const resetButtonHarness = await loader.getHarness(
      SkyButtonHarness.with({ dataSkyId: 'reset-colorpicker' }),
    );
    const toggleResetButtonHarness = await loader.getHarness(
      SkyButtonHarness.with({ dataSkyId: 'toggle-reset-button' }),
    );

    fixture.detectChanges();
    await fixture.whenStable();

    return {
      colorpickerHarness,
      openButtonHarness,
      resetButtonHarness,
      toggleResetButtonHarness,
      fixture,
    };
  }

  function getSelectedColor(
    fixture: ComponentFixture<ColorpickerProgrammaticExampleComponent>,
  ): string | undefined {
    return (
      fixture.nativeElement as HTMLElement
    ).querySelector<HTMLInputElement>('input[formControlName="favoriteColor"]')
      ?.value;
  }

  function getDisplayedColor(
    fixture: ComponentFixture<ColorpickerProgrammaticExampleComponent>,
  ): string | undefined {
    const button = (
      fixture.nativeElement as HTMLElement
    ).querySelector<HTMLButtonElement>('button.sky-colorpicker-button');

    return button ? getComputedStyle(button).backgroundColor : undefined;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ColorpickerProgrammaticExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should show red as the initial color', async () => {
    const { colorpickerHarness, fixture } = await setupTest();

    await expectAsync(colorpickerHarness.getLabelText()).toBeResolvedTo(
      'What is your favorite color?',
    );
    expect(getSelectedColor(fixture)).toBe('rgba(255,0,0,1)');
    await expectAsync(colorpickerHarness.isColorpickerOpen()).toBeResolvedTo(
      false,
    );
  });

  it('should open the colorpicker when the open button is clicked', async () => {
    const { colorpickerHarness, openButtonHarness } = await setupTest();

    await openButtonHarness.click();

    await expectAsync(colorpickerHarness.isColorpickerOpen()).toBeResolvedTo(
      true,
    );
  });

  it('should reset the colorpicker to its initial color when the reset button is clicked', async () => {
    const {
      colorpickerHarness,
      openButtonHarness,
      resetButtonHarness,
      fixture,
    } = await setupTest();

    await openButtonHarness.click();
    const dropdownHarness = await colorpickerHarness.getColorpickerDropdown();
    await dropdownHarness.setHexValue('#00f');
    await dropdownHarness.clickApplyButton();

    expect(getSelectedColor(fixture)).toBe('rgba(0,0,255,1)');
    expect(getDisplayedColor(fixture)).toBe('rgb(0, 0, 255)');

    await resetButtonHarness.click();

    expect(getSelectedColor(fixture)).toBe('rgba(255,0,0,1)');
    expect(getDisplayedColor(fixture)).toBe('rgb(255, 0, 0)');
  });

  it('should show an error for a color below 80% opacity', async () => {
    const { colorpickerHarness, fixture } = await setupTest();

    await colorpickerHarness.clickColorpickerButton();
    let dropdownHarness = await colorpickerHarness.getColorpickerDropdown();
    await dropdownHarness.setAlphaValue('.2');
    await dropdownHarness.clickApplyButton();
    fixture.detectChanges();

    await expectAsync(colorpickerHarness.hasError('opaque')).toBeResolvedTo(
      true,
    );

    await colorpickerHarness.clickColorpickerButton();
    dropdownHarness = await colorpickerHarness.getColorpickerDropdown();
    await dropdownHarness.setAlphaValue('1');
    await dropdownHarness.clickApplyButton();
    fixture.detectChanges();

    await expectAsync(colorpickerHarness.hasError('opaque')).toBeResolvedTo(
      false,
    );
  });

  it('should show and hide the reset button when the toggle button is clicked', async () => {
    const { colorpickerHarness, toggleResetButtonHarness } = await setupTest();

    await expectAsync(colorpickerHarness.hasResetButton()).toBeResolvedTo(
      false,
    );

    await toggleResetButtonHarness.click();

    await expectAsync(colorpickerHarness.hasResetButton()).toBeResolvedTo(true);

    await toggleResetButtonHarness.click();

    await expectAsync(colorpickerHarness.hasResetButton()).toBeResolvedTo(
      false,
    );
  });
});
