import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness, SkyCheckboxHarness } from '@skyux/forms/testing';
import { SkyDropdownHarness } from '@skyux/popovers/testing';

import { LayoutCardBasicExampleComponent } from './example.component';

describe('Basic card example', () => {
  async function setupTest(): Promise<{
    element: HTMLElement;
    loader: HarnessLoader;
  }> {
    await TestBed.configureTestingModule({
      imports: [LayoutCardBasicExampleComponent],
      providers: [provideNoopSkyAnimations()],
    }).compileComponents();

    const fixture = TestBed.createComponent(LayoutCardBasicExampleComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    fixture.detectChanges();
    await fixture.whenStable();

    return { element: fixture.nativeElement as HTMLElement, loader };
  }

  it('should hide the card titles', async () => {
    const { element, loader } = await setupTest();

    expect(element.textContent).toContain('Large card');
    expect(element.textContent).toContain('Small card');

    await (
      await loader.getHarness(
        SkyCheckboxHarness.with({ dataSkyId: 'show-title-checkbox' }),
      )
    ).uncheck();

    expect(element.textContent).not.toContain('Large card');
    expect(element.textContent).not.toContain('Small card');
  });

  it('should hide the card content', async () => {
    const { element, loader } = await setupTest();

    expect(element.textContent).toContain('amount of space');

    await (
      await loader.getHarness(
        SkyCheckboxHarness.with({ dataSkyId: 'show-content-checkbox' }),
      )
    ).uncheck();

    expect(element.textContent).not.toContain('amount of space');
  });

  it('should hide the card actions', async () => {
    const { loader } = await setupTest();

    await (
      await loader.getHarness(
        SkyCheckboxHarness.with({ dataSkyId: 'show-action-checkbox' }),
      )
    ).uncheck();

    await expectAsync(
      loader.getHarnessOrNull(
        SkyButtonHarness.with({ dataSkyId: 'card-action-button' }),
      ),
    ).toBeResolvedTo(null);
    await expectAsync(
      loader.getHarnessOrNull(SkyDropdownHarness),
    ).toBeResolvedTo(null);
  });

  it('should hide the card checkboxes', async () => {
    const { loader } = await setupTest();

    // The four example controls plus one selection checkbox per card.
    expect((await loader.getAllHarnesses(SkyCheckboxHarness)).length).toBe(6);

    await (
      await loader.getHarness(
        SkyCheckboxHarness.with({ dataSkyId: 'show-checkbox-checkbox' }),
      )
    ).uncheck();

    expect((await loader.getAllHarnesses(SkyCheckboxHarness)).length).toBe(4);
  });

  it('should alert when the large card action is clicked', async () => {
    const { loader } = await setupTest();
    const alertSpy = spyOn(window, 'alert');

    await (
      await loader.getHarness(
        SkyButtonHarness.with({ dataSkyId: 'card-action-button' }),
      )
    ).click();

    expect(alertSpy).toHaveBeenCalledOnceWith('Action clicked!');
  });

  it('should alert when the small card action is clicked', async () => {
    const { loader } = await setupTest();
    const alertSpy = spyOn(window, 'alert');
    const dropdown = await loader.getHarness(SkyDropdownHarness);

    await dropdown.clickDropdownButton();
    await (
      await (await dropdown.getDropdownMenu()).getItem({ text: 'Action' })
    ).click();

    expect(alertSpy).toHaveBeenCalledOnceWith('Action clicked!');
  });
});
