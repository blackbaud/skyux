import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import {
  SkyHelpTestingController,
  SkyHelpTestingModule,
} from '@skyux/core/testing';
import { SkyFormErrorHarness } from '@skyux/forms/testing';
import { SkyHelpInlineHarness } from '@skyux/help-inline/testing';

import { TextEditorHelpKeyExampleComponent } from './example.component';

describe('Text editor with help key example', () => {
  async function setupTest(): Promise<{
    fixture: ComponentFixture<TextEditorHelpKeyExampleComponent>;
    helpInlineHarness: SkyHelpInlineHarness;
    loader: HarnessLoader;
  }> {
    const fixture = TestBed.createComponent(TextEditorHelpKeyExampleComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    fixture.detectChanges();
    await fixture.whenStable();

    const helpInlineHarness = await loader.getHarness(SkyHelpInlineHarness);

    return { fixture, helpInlineHarness, loader };
  }

  function getEditorBody(
    fixture: ComponentFixture<TextEditorHelpKeyExampleComponent>,
  ): HTMLElement {
    const iframe = (fixture.nativeElement as HTMLElement).querySelector(
      'iframe',
    )!;

    return iframe.contentDocument!.body;
  }

  async function enterText(
    fixture: ComponentFixture<TextEditorHelpKeyExampleComponent>,
    html: string,
  ): Promise<void> {
    const body = getEditorBody(fixture);

    body.innerHTML = html;
    body.ownerDocument.dispatchEvent(new Event('input'));

    fixture.detectChanges();
    await fixture.whenStable();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TextEditorHelpKeyExampleComponent, SkyHelpTestingModule],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should display the initial message', async () => {
    const { fixture, loader } = await setupTest();

    const text = (fixture.nativeElement as HTMLElement).textContent;

    expect(text).toContain('Message');
    expect(text).toContain(
      'Include details about how to opt out of future email.',
    );
    expect(getEditorBody(fixture).textContent).toContain(
      'Exclusively committed to your impact',
    );
    expect(await loader.getHarnessOrNull(SkyFormErrorHarness)).toBeNull();
  });

  it('should open the help topic when the user clicks the help button', async () => {
    const { helpInlineHarness } = await setupTest();

    await helpInlineHarness.click();

    TestBed.inject(SkyHelpTestingController).expectCurrentHelpKey('email-help');
  });

  it('should show an error when the message does not include the company name', async () => {
    const { fixture, loader } = await setupTest();

    await enterText(fixture, '<p>Thank you for your support.</p>');

    const formError = await loader.getHarness(SkyFormErrorHarness);

    await expectAsync(formError.getErrorText()).toBeResolvedTo(
      'Message must include company name.',
    );

    await enterText(fixture, '<p>Thank you for supporting Blackbaud.</p>');

    expect(await loader.getHarnessOrNull(SkyFormErrorHarness)).toBeNull();
  });
});
