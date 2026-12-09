import { TestBed } from '@angular/core/testing';

import { LayoutFormatExampleComponent } from './example.component';

describe('Format example', () => {
  function setupTest(): HTMLElement {
    const fixture = TestBed.createComponent(LayoutFormatExampleComponent);

    fixture.detectChanges();

    return fixture.nativeElement as HTMLElement;
  }

  it('should display the important numbers in the text', () => {
    const element = setupTest();

    expect(element.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      '39,210 is an important number. 78 is important, too, but not as important as 39,210.',
    );
  });
});
