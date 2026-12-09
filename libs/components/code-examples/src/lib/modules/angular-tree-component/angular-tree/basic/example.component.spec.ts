import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyHelpInlineHarness } from '@skyux/help-inline/testing';

import { AngularTreeComponentAngularTreeBasicExampleComponent } from './example.component';

describe('Basic angular tree example', () => {
  async function setupTest(): Promise<{
    element: HTMLElement;
    loader: HarnessLoader;
  }> {
    const fixture = TestBed.createComponent(
      AngularTreeComponentAngularTreeBasicExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    fixture.detectChanges();
    await fixture.whenStable();

    return { element: fixture.nativeElement as HTMLElement, loader };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AngularTreeComponentAngularTreeBasicExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should show every node expanded', async () => {
    const { element } = await setupTest();

    for (const nodeName of [
      'Animals',
      'Cats',
      'Burmese',
      'Persian',
      'Tabby',
      'Dogs',
      'Beagle',
      'German shepherd',
      'Labrador retriever',
    ]) {
      expect(element.textContent).toContain(nodeName);
    }
  });

  it('should show help content for a node', async () => {
    const { loader } = await setupTest();

    const helpInline = await loader.getHarness(
      SkyHelpInlineHarness.with({ ancestor: '[data-sky-id="node-Cats"]' }),
    );
    await helpInline.click();

    await expectAsync(helpInline.getPopoverTitle()).toBeResolvedTo(
      'What is a cat?',
    );
    await expectAsync(helpInline.getPopoverContent()).toBeResolvedTo(
      'Example help content for cats.',
    );
  });
});
