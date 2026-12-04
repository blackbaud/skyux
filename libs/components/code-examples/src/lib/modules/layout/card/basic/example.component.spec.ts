import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness, SkyCheckboxHarness } from '@skyux/forms/testing';

import { LayoutCardBasicExampleComponent } from './example.component';

describe('Basic card example', () => {
  async function setupTest(): Promise<{
    fixture: ComponentFixture<LayoutCardBasicExampleComponent>;
    getCheckbox: (dataSkyId: string) => Promise<SkyCheckboxHarness>;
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

    const getCheckbox = (dataSkyId: string): Promise<SkyCheckboxHarness> =>
      loader.getHarness(SkyCheckboxHarness.with({ dataSkyId }));

    return { fixture, getCheckbox, loader };
  }

  function countInCards(
    fixture: ComponentFixture<LayoutCardBasicExampleComponent>,
    selector: string,
  ): number {
    return fixture.debugElement.queryAll(By.css(`sky-card ${selector}`)).length;
  }

  const sections = [
    {
      name: 'title',
      checkboxId: 'show-title-checkbox',
      selector: 'sky-card-title',
    },
    {
      name: 'content',
      checkboxId: 'show-content-checkbox',
      selector: 'sky-card-content',
    },
    {
      name: 'action',
      checkboxId: 'show-action-checkbox',
      selector: 'sky-card-actions',
    },
    {
      name: 'checkbox',
      checkboxId: 'show-checkbox-checkbox',
      selector: '.sky-card-check',
    },
  ];

  it('should show every card section initially', async () => {
    const { fixture, getCheckbox } = await setupTest();

    for (const { checkboxId, selector } of sections) {
      await expectAsync(
        (await getCheckbox(checkboxId)).isChecked(),
      ).toBeResolvedTo(true);
      expect(countInCards(fixture, selector)).toBe(2);
    }
  });

  for (const { name, checkboxId, selector } of sections) {
    it(`should show and hide the card ${name}`, async () => {
      const { fixture, getCheckbox } = await setupTest();
      const checkbox = await getCheckbox(checkboxId);

      await checkbox.uncheck();
      expect(countInCards(fixture, selector)).toBe(0);

      await checkbox.check();
      expect(countInCards(fixture, selector)).toBe(2);
    });
  }

  it('should alert when the large card action is clicked', async () => {
    const { loader } = await setupTest();
    const alertSpy = spyOn(window, 'alert');

    const actionButton = await loader.getHarness(
      SkyButtonHarness.with({ dataSkyId: 'card-action-button' }),
    );
    await actionButton.click();

    expect(alertSpy).toHaveBeenCalledOnceWith('Action clicked!');
  });
});
