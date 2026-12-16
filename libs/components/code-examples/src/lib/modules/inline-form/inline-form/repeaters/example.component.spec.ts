import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyButtonHarness, SkyInputBoxHarness } from '@skyux/forms/testing';
import { SkyInlineFormHarness } from '@skyux/inline-form/testing';
import { SkyRepeaterHarness } from '@skyux/lists/testing';

import { InlineFormRepeatersExampleComponent } from './example.component';

describe('Inline form with repeater demo', () => {
  async function setupTest(options: { itemId: number }): Promise<{
    repeaterHarness: SkyRepeaterHarness;
    inlineFormHarness: SkyInlineFormHarness;
    fixture: ComponentFixture<InlineFormRepeatersExampleComponent>;
  }> {
    await TestBed.configureTestingModule({
      imports: [InlineFormRepeatersExampleComponent],
      providers: [provideNoopSkyAnimations()],
    }).compileComponents();

    const fixture = TestBed.createComponent(
      InlineFormRepeatersExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const repeaterHarness = await loader.getHarness(SkyRepeaterHarness);
    const item = await repeaterHarness.getRepeaterItems();
    const inlineFormHarness =
      await item[options.itemId].queryHarness(SkyInlineFormHarness);

    return { repeaterHarness, inlineFormHarness, fixture };
  }

  it('should set up the spring gala item inline form', async () => {
    const { inlineFormHarness } = await setupTest({
      itemId: 1,
    });
    const editButton = await inlineFormHarness.queryHarness(
      SkyButtonHarness.with({ dataSkyId: 'edit-button' }),
    );
    await editButton.click();
    await expectAsync(inlineFormHarness?.isFormExpanded()).toBeResolvedTo(true);

    // You can query inline form buttons when the form is open.
    const buttons = await inlineFormHarness?.getButtons();
    await expectAsync(buttons[0].getText()).toBeResolvedTo('Save');
    const cancelButton = buttons[1];

    await cancelButton.click();
    await expectAsync(inlineFormHarness?.isFormExpanded()).toBeResolvedTo(
      false,
    );
  });

  it('should save changes to the item', async () => {
    const { repeaterHarness, inlineFormHarness } = await setupTest({
      itemId: 1,
    });

    await (
      await inlineFormHarness.queryHarness(
        SkyButtonHarness.with({ dataSkyId: 'edit-button' }),
      )
    ).click();

    const noteInput = await (
      await (
        await inlineFormHarness.getTemplate()
      ).queryHarness(SkyInputBoxHarness.with({ dataSkyId: 'note' }))
    ).querySelector('input');
    await noteInput.clear();
    await noteInput.sendKeys('An updated event');

    await (await inlineFormHarness.getButton({ text: 'Save' })).click();

    const items = await repeaterHarness.getRepeaterItems();
    await expectAsync(inlineFormHarness.isFormExpanded()).toBeResolvedTo(false);
    await expectAsync(items[1].getContentText()).toBeResolvedTo(
      'An updated event',
    );
    await expectAsync(items[1].getTitleText()).toBeResolvedTo(
      '2019 Special Winter Event',
    );
  });
});
