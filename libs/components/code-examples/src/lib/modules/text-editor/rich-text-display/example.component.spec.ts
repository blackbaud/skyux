import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextEditorRichTextDisplayExampleComponent } from './example.component';

describe('Rich text display example', () => {
  async function setupTest(): Promise<{
    fixture: ComponentFixture<TextEditorRichTextDisplayExampleComponent>;
  }> {
    const fixture = TestBed.createComponent(
      TextEditorRichTextDisplayExampleComponent,
    );

    fixture.detectChanges();
    await fixture.whenStable();

    return { fixture };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TextEditorRichTextDisplayExampleComponent],
    });
  });

  it('should display the rich text', async () => {
    const { fixture } = await setupTest();

    const el = fixture.nativeElement as HTMLElement;
    const linkTexts = Array.from(el.querySelectorAll('a'), (link) =>
      link.textContent?.trim(),
    );

    expect(el.textContent).toContain('Exclusively committed to your impact');
    expect(linkTexts).toEqual([
      'Build a better world',
      'Explore our solutions',
    ]);
  });
});
