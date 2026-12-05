import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  SkyHelpTestingController,
  SkyHelpTestingModule,
} from '@skyux/core/testing';
import { SkyFieldGroupHarness } from '@skyux/forms/testing';

import { FormsFieldGroupHelpKeyExampleComponent } from './example.component';

describe('Field group', () => {
  async function setupTest(): Promise<{
    fieldGroupHarness: SkyFieldGroupHarness;
    fixture: ComponentFixture<FormsFieldGroupHelpKeyExampleComponent>;
    helpController: SkyHelpTestingController;
  }> {
    const fixture = TestBed.createComponent(
      FormsFieldGroupHelpKeyExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const fieldGroupHarness = await loader.getHarness(SkyFieldGroupHarness);
    const helpController = TestBed.inject(SkyHelpTestingController);

    return { fieldGroupHarness, fixture, helpController };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsFieldGroupHelpKeyExampleComponent, SkyHelpTestingModule],
    });
  });

  it('should have the correct help key', async () => {
    const { fieldGroupHarness, helpController } = await setupTest();

    await fieldGroupHarness.clickHelpInline();

    helpController.expectCurrentHelpKey('address-help');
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
