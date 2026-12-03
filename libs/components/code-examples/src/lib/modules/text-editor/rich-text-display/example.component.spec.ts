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

  it('should display the formatted rich text', async () => {
    const { fixture } = await setupTest();

    const displayEl = (fixture.nativeElement as HTMLElement).querySelector(
      'sky-rich-text-display',
    );

    expect(displayEl?.querySelector('b')?.textContent).toBe(
      'Exclusively committed to your impact',
    );
    expect(
      Array.from(displayEl?.querySelectorAll('li a') ?? []).map(
        (link) => link.textContent,
      ),
    ).toEqual(['Build a better world', 'Explore our solutions']);
  });
});
