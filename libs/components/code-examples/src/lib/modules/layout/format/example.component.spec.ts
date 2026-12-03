import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { LayoutFormatExampleComponent } from './example.component';

describe('Format example', () => {
  function setupTest(): HTMLElement {
    TestBed.configureTestingModule({
      imports: [LayoutFormatExampleComponent],
    });

    const fixture = TestBed.createComponent(LayoutFormatExampleComponent);
    fixture.detectChanges();

    return fixture.debugElement.query(By.css('sky-format'))
      .nativeElement as HTMLElement;
  }

  it('should insert the formatted values into the text', () => {
    const formatEl = setupTest();

    expect(formatEl.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      '39,210 is an important number. 78 is important, too, but not as important as 39,210.',
    );
  });

  it('should render each value from its template', () => {
    const formatEl = setupTest();

    expect(
      Array.from(formatEl.querySelectorAll('strong.number-large')).map((el) =>
        el.textContent?.trim(),
      ),
    ).toEqual(['39,210', '39,210']);
    expect(
      Array.from(formatEl.querySelectorAll('strong.number-medium')).map((el) =>
        el.textContent?.trim(),
      ),
    ).toEqual(['78']);
  });
});
