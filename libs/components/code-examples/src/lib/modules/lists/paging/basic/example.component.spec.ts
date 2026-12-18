import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyPagingHarness } from '@skyux/lists/testing';

import { ListsPagingBasicExampleComponent } from './example.component';

describe('Basic paging example', () => {
  async function setupTest(): Promise<{
    fixture: ComponentFixture<ListsPagingBasicExampleComponent>;
    pagingHarness: SkyPagingHarness;
  }> {
    await TestBed.configureTestingModule({
      imports: [ListsPagingBasicExampleComponent],
      providers: [provideNoopSkyAnimations()],
    }).compileComponents();

    const fixture = TestBed.createComponent(ListsPagingBasicExampleComponent);
    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);
    const pagingHarness = await loader.getHarness(SkyPagingHarness);

    return { fixture, pagingHarness };
  }

  it('should navigate to a selected page', async () => {
    const { fixture, pagingHarness } = await setupTest();

    await expectAsync(pagingHarness.getCurrentPage()).toBeResolvedTo(5);

    await pagingHarness.clickPageButton(63);

    fixture.detectChanges();
    await fixture.whenStable();

    await expectAsync(pagingHarness.getCurrentPage()).toBeResolvedTo(63);
  });
});
