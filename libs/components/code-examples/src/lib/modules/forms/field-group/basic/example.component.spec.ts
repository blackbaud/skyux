import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SkyFieldGroupHarness } from '@skyux/forms/testing';

import { FormsFieldGroupBasicExampleComponent } from './example.component';

describe('Field group basic example', () => {
  async function setupTest(): Promise<{
    fieldGroupHarness: SkyFieldGroupHarness;
    fixture: ComponentFixture<FormsFieldGroupBasicExampleComponent>;
  }> {
    const fixture = TestBed.createComponent(
      FormsFieldGroupBasicExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const fieldGroupHarness = await loader.getHarness(SkyFieldGroupHarness);

    return { fieldGroupHarness, fixture };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsFieldGroupBasicExampleComponent],
    });
  });

  it('should show the address heading', async () => {
    const { fieldGroupHarness } = await setupTest();

    await expectAsync(fieldGroupHarness.getHeadingText()).toBeResolvedTo(
      'Address',
    );
  });

  it('should let the user select a state', async () => {
    const { fixture } = await setupTest();
    const select = fixture.debugElement.query(By.css('select'))
      .nativeElement as HTMLSelectElement;

    select.value = 'CA';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(select.value).toBe('CA');
  });
});
