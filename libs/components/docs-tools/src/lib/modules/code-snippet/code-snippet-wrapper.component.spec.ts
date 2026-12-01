import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectAsync } from '@skyux-sdk/testing';

import { SkyDocsCodeSnippetWrapperComponent } from './code-snippet-wrapper.component';

@Component({
  template: `
    <sky-docs-code-snippet [stacked]="stacked()">
      <code>const foo = 'bar';</code>
    </sky-docs-code-snippet>
  `,
  imports: [SkyDocsCodeSnippetWrapperComponent],
})
class TestComponent {
  public stacked = signal(false);
}

describe('SkyDocsCodeSnippetWrapperComponent', () => {
  let fixture: ComponentFixture<TestComponent>;

  function getWrapperElement(): HTMLElement | null {
    return (fixture.nativeElement as HTMLElement).querySelector(
      'sky-docs-code-snippet',
    );
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestComponent],
    });

    fixture = TestBed.createComponent(TestComponent);
  });

  it('should render the code content in a pre element', async () => {
    await fixture.whenStable();

    expect(getWrapperElement()?.querySelector('pre > code')?.textContent).toBe(
      "const foo = 'bar';",
    );
  });

  it('should add a bottom margin when stacked', async () => {
    await fixture.whenStable();

    expect(getWrapperElement()).not.toHaveClass('sky-margin-stacked-lg');

    fixture.componentInstance.stacked.set(true);
    fixture.detectChanges();

    expect(getWrapperElement()).toHaveClass('sky-margin-stacked-lg');
  });

  it('should be accessible', async () => {
    await fixture.whenStable();

    await expectAsync(fixture.nativeElement).toBeAccessible();
  });
});
