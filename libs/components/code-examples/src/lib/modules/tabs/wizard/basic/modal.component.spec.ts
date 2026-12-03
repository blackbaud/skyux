import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyCheckboxHarness, SkyInputBoxHarness } from '@skyux/forms/testing';
import { SkyModalInstance } from '@skyux/modals';
import { SkyPhoneFieldHarness } from '@skyux/phone-field/testing';
import {
  SkyTabsetHarness,
  SkyTabsetNavButtonHarness,
} from '@skyux/tabs/testing';

import { ModalComponent } from './modal.component';

describe('Wizard tabset demo', () => {
  async function setupTest(options: { dataSkyId?: string }): Promise<{
    harness: SkyTabsetHarness;
    fixture: ComponentFixture<ModalComponent>;
    loader: HarnessLoader;
  }> {
    await TestBed.configureTestingModule({
      providers: [
        provideNoopSkyAnimations(),
        provideRouter([]),
        SkyModalInstance,
      ],
      imports: [ModalComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(ModalComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const harness = await loader.getHarness(
      SkyTabsetHarness.with({ dataSkyId: options.dataSkyId }),
    );
    return { harness, fixture, loader };
  }

  async function enterText(
    loader: HarnessLoader,
    dataSkyId: string,
    text: string,
  ): Promise<void> {
    const input = await (
      await loader.getHarness(SkyInputBoxHarness.with({ dataSkyId }))
    ).querySelector('input');

    await input.sendKeys(text);
  }

  it('should set up the tabset wizard', async () => {
    const { harness, loader } = await setupTest({
      dataSkyId: 'sign-up-wizard',
    });

    // You can get all tab button harnesses from the tabset harness.
    const tabs = await harness.getTabButtonHarnesses();
    expect(tabs.length).toBe(3);
    await expectAsync(tabs[1].isDisabled()).toBeResolvedTo(true);

    // You can get the tab button harness from its `tabHeading`
    const tab2 = await harness.getTabButtonHarness({
      tabHeading: '2. Contact Information',
    });
    await expectAsync(tab2.isActive()).toBeResolvedTo(false);

    // You can get the active tab button's harness.
    const activeTab = await harness.getActiveTabButton();
    await expectAsync(activeTab?.getTabHeading()).toBeResolvedTo(
      '1. Biographical Details',
    );

    // You can get the tabset nav button harnesses by their `buttonType`.
    const previousButton = await loader.getHarness(
      SkyTabsetNavButtonHarness.with({
        buttonType: 'previous',
      }),
    );
    const nextButton = await loader.getHarness(
      SkyTabsetNavButtonHarness.with({
        buttonType: 'next',
      }),
    );

    await expectAsync(previousButton.isDisabled()).toBeResolvedTo(true);
    await expectAsync(nextButton.isDisabled()).toBeResolvedTo(true);
  });

  it('should enable the second step once the first step is complete', async () => {
    const { harness, loader } = await setupTest({
      dataSkyId: 'sign-up-wizard',
    });

    const tab1Harness = await harness.getActiveTabButton();

    // You can query the tab content harness' internal harnesses.
    const inputHarnesses = await (
      await tab1Harness?.getTabContentHarness()
    )?.queryHarnesses(SkyInputBoxHarness);
    expect(inputHarnesses?.length).toBe(3);

    await enterText(loader, 'first-name', 'John');
    await enterText(loader, 'last-name', 'Doe');

    // If changes in the test causes the tabset to swap to dropdown mode
    // open the dropdown to access tab button harnesses
    if ((await harness.getMode()) === 'dropdown') {
      await harness.clickDropdownTab();
    }

    const tab2 = await harness.getTabButtonHarness({
      tabHeading: '2. Contact Information',
    });
    expect(await tab2.isDisabled()).toBe(false);

    const nextButton = await loader.getHarness(
      SkyTabsetNavButtonHarness.with({ buttonType: 'next' }),
    );
    expect(await nextButton.isDisabled()).toBe(false);

    await nextButton.click();
    await expectAsync(tab2.isActive()).toBeResolvedTo(true);
  });

  it('should enable the third step and the finish button as each step is completed', async () => {
    const { loader } = await setupTest({
      dataSkyId: 'sign-up-wizard',
    });

    const nextButton = await loader.getHarness(
      SkyTabsetNavButtonHarness.with({ buttonType: 'next' }),
    );

    await enterText(loader, 'first-name', 'John');
    await enterText(loader, 'last-name', 'Doe');

    await nextButton.click();

    // The next button is disabled until the third step is enabled.
    await expectAsync(nextButton.isDisabled()).toBeResolvedTo(true);

    const phoneField = await (
      await loader.getHarness(
        SkyInputBoxHarness.with({ dataSkyId: 'phone-number' }),
      )
    ).queryHarness(SkyPhoneFieldHarness);
    await (await phoneField.getControl()).setValue('6675555309');
    await enterText(loader, 'email', 'john@example.com');

    await expectAsync(nextButton.isDisabled()).toBeResolvedTo(false);

    await nextButton.click();

    // The finish button is only displayed on the last step.
    const finishButton = await loader.getHarness(
      SkyTabsetNavButtonHarness.with({ buttonType: 'finish' }),
    );
    await expectAsync(finishButton.isDisabled()).toBeResolvedTo(true);

    await (
      await loader.getHarness(
        SkyCheckboxHarness.with({ dataSkyId: 'terms-accepted' }),
      )
    ).check();

    await expectAsync(finishButton.isDisabled()).toBeResolvedTo(false);
  });
});
