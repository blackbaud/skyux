import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SkyPagingHarness } from '@skyux/lists/testing';

import { ListsPagingBasicExampleComponent } from './example.component';

describe('Basic paging example', () => {
  it('should show the current page after a page is selected', async () => {
    const fixture = TestBed.createComponent(ListsPagingBasicExampleComponent);
    const pagingHarness =
      await TestbedHarnessEnvironment.loader(fixture).getHarness(
        SkyPagingHarness,
      );
    const text = fixture.debugElement.query(By.css('p'))
      .nativeElement as HTMLParagraphElement;

    expect(text.textContent).toBe('The current page is 1.');

    await pagingHarness.clickPageButton(2);

    await expectAsync(pagingHarness.getCurrentPage()).toBeResolvedTo(2);
    expect(text.textContent).toBe('The current page is 2.');
  });
});
