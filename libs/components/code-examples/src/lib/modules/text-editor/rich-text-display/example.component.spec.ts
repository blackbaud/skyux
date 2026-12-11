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

    const text = (fixture.nativeElement as HTMLElement).textContent;

    expect(text).toContain('Exclusively committed to your impact');
    expect(text).toContain('Build a better world');
    expect(text).toContain('Explore our solutions');
  });
});
