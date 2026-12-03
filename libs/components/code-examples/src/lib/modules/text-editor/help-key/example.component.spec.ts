import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import {
  SkyHelpTestingController,
  SkyHelpTestingModule,
} from '@skyux/core/testing';
import { SkyHelpInlineHarness } from '@skyux/help-inline/testing';

import { TextEditorHelpKeyExampleComponent } from './example.component';

describe('Text editor with help key example', () => {
  async function setupTest(): Promise<{
    fixture: ComponentFixture<TextEditorHelpKeyExampleComponent>;
    helpInlineHarness: SkyHelpInlineHarness;
  }> {
    const fixture = TestBed.createComponent(TextEditorHelpKeyExampleComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    fixture.detectChanges();
    await fixture.whenStable();

    const helpInlineHarness = await loader.getHarness(SkyHelpInlineHarness);

    return { fixture, helpInlineHarness };
  }

  function getElement(
    fixture: ComponentFixture<TextEditorHelpKeyExampleComponent>,
    selector: string,
  ): HTMLElement | null {
    return (fixture.nativeElement as HTMLElement).querySelector(selector);
  }

  function getEditorBody(
    fixture: ComponentFixture<TextEditorHelpKeyExampleComponent>,
  ): HTMLElement {
    const iframe = getElement(fixture, 'iframe') as HTMLIFrameElement;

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
    const { fixture } = await setupTest();

    expect(getElement(fixture, '.sky-control-label')?.textContent).toBe(
      'Message',
    );
    expect(
      getElement(fixture, '.sky-text-editor-hint-text')?.textContent?.trim(),
    ).toBe('Include details about how to opt out of future email.');
    expect(getEditorBody(fixture).textContent).toContain(
      'Exclusively committed to your impact',
    );
    expect(getElement(fixture, 'sky-form-error')).toBeNull();
  });

  it('should open the help topic when the user clicks the help button', async () => {
    const { helpInlineHarness } = await setupTest();

    await helpInlineHarness.click();

    TestBed.inject(SkyHelpTestingController).expectCurrentHelpKey('email-help');
  });

  it('should show an error when the message does not include the company name', async () => {
    const { fixture } = await setupTest();

    await enterText(fixture, '<p>Thank you for your support.</p>');

    expect(getElement(fixture, 'sky-form-error')?.textContent).toContain(
      'Message must include company name.',
    );

    await enterText(fixture, '<p>Thank you for supporting Blackbaud.</p>');

    expect(getElement(fixture, 'sky-form-error')).toBeNull();
  });
});
