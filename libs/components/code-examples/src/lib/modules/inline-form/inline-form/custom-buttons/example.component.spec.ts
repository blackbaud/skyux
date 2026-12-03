import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness } from '@skyux/forms/testing';
import { SkyInlineFormHarness } from '@skyux/inline-form/testing';

import { InlineFormCustomButtonsExampleComponent } from './example.component';

describe('Inline form custom button demo', () => {
  async function setupTest(options: { dataSkyId?: string }): Promise<{
    harness: SkyInlineFormHarness;
    fixture: ComponentFixture<InlineFormCustomButtonsExampleComponent>;
  }> {
    await TestBed.configureTestingModule({
      imports: [InlineFormCustomButtonsExampleComponent],
      providers: [provideNoopSkyAnimations()],
    }).compileComponents();

    const fixture = TestBed.createComponent(
      InlineFormCustomButtonsExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const harness = await loader.getHarness(
      SkyInlineFormHarness.with({ dataSkyId: options.dataSkyId }),
    );
    return { harness, fixture };
  }

  it('should change the first name', async () => {
    const { harness, fixture } = await setupTest({
      dataSkyId: 'first-name',
    });

    // You can query components inside the inline form when closed.
    const editButton = await harness.queryHarness(
      SkyButtonHarness.with({ dataSkyId: 'edit-button' }),
    );
    await editButton.click();

    await expectAsync(harness.isFormExpanded()).toBeResolvedTo(true);

    // You can query inline form buttons when the form is open.
    const buttons = await harness.getButtons();
    await expectAsync(buttons[0].getText()).toBeResolvedTo('Save');
    await expectAsync(buttons[1].getStyleType()).toBeResolvedTo('default');

    // You can query components from the inline form template when the form is open.
    const inputHarness = await (
      await harness.getTemplate()
    ).querySelector('input');
    await expectAsync(inputHarness.getProperty('value')).toBeResolvedTo('Jane');

    await inputHarness.sendKeys('t');
    await inputHarness.blur();
    fixture.detectChanges();

    await buttons[0].click();
    await expectAsync(harness.isFormExpanded()).toBeResolvedTo(false);

    await editButton.click();
    await expectAsync(
      (await (await harness.getTemplate()).querySelector('input')).getProperty(
        'value',
      ),
    ).toBeResolvedTo('Janet');
  });

  it('should disable the save button when the first name is empty', async () => {
    const { harness } = await setupTest({
      dataSkyId: 'first-name',
    });

    await (
      await harness.queryHarness(
        SkyButtonHarness.with({ dataSkyId: 'edit-button' }),
      )
    ).click();

    // You can get a specific inline form button by its text.
    const saveButton = (await harness.getButtons({ text: 'Save' }))[0];
    const clearButton = (await harness.getButtons({ text: 'Clear' }))[0];

    await expectAsync(saveButton.isDisabled()).toBeResolvedTo(false);

    await clearButton.click();

    await expectAsync(saveButton.isDisabled()).toBeResolvedTo(true);
  });
});
