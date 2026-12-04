import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkyInputBoxHarness } from '@skyux/forms/testing';

import { ValidationEmailValidationControlValidatorExampleComponent } from './example.component';

describe('Email validation on reactive form controls example', () => {
  async function setupTest(): Promise<{
    fixture: ComponentFixture<ValidationEmailValidationControlValidatorExampleComponent>;
    inputBoxHarness: SkyInputBoxHarness;
  }> {
    const fixture = TestBed.createComponent(
      ValidationEmailValidationControlValidatorExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    fixture.detectChanges();
    await fixture.whenStable();

    const inputBoxHarness = await loader.getHarness(SkyInputBoxHarness);

    return { fixture, inputBoxHarness };
  }

  async function enterValue(
    fixture: ComponentFixture<ValidationEmailValidationControlValidatorExampleComponent>,
    inputBoxHarness: SkyInputBoxHarness,
    value: string,
  ): Promise<void> {
    const input = await inputBoxHarness.querySelector('input');

    await input.clear();
    await input.sendKeys(value);
    await input.blur();

    fixture.detectChanges();
    await fixture.whenStable();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ValidationEmailValidationControlValidatorExampleComponent],
    });
  });

  it('should not show an error initially', async () => {
    const { inputBoxHarness } = await setupTest();

    await expectAsync(inputBoxHarness.getLabelText()).toBeResolvedTo(
      'Email address',
    );
    await expectAsync(inputBoxHarness.hasEmailError()).toBeResolvedTo(false);
  });

  it('should show an error for an invalid value', async () => {
    const { fixture, inputBoxHarness } = await setupTest();

    await enterValue(fixture, inputBoxHarness, 'not-an-email');

    await expectAsync(inputBoxHarness.hasEmailError()).toBeResolvedTo(true);
  });

  it('should clear the error when the user enters an email address', async () => {
    const { fixture, inputBoxHarness } = await setupTest();

    await enterValue(fixture, inputBoxHarness, 'not-an-email');
    await enterValue(fixture, inputBoxHarness, 'name@example.com');

    await expectAsync(inputBoxHarness.hasEmailError()).toBeResolvedTo(false);
  });

  it('should require a value', async () => {
    const { inputBoxHarness } = await setupTest();
    const input = await inputBoxHarness.querySelector('input');

    await input.focus();
    await input.blur();

    await expectAsync(inputBoxHarness.hasRequiredError()).toBeResolvedTo(true);
  });
});
