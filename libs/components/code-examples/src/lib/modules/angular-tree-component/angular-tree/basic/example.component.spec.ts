import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyHelpInlineHarness } from '@skyux/help-inline/testing';

import { AngularTreeComponentAngularTreeBasicExampleComponent } from './example.component';

describe('Basic angular tree example', () => {
  async function setupTest(): Promise<{
    fixture: ComponentFixture<AngularTreeComponentAngularTreeBasicExampleComponent>;
    loader: HarnessLoader;
  }> {
    const fixture = TestBed.createComponent(
      AngularTreeComponentAngularTreeBasicExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    fixture.detectChanges();
    await fixture.whenStable();

    return { fixture, loader };
  }

  // The tree view has no test harness, so query the DOM for its nodes.
  function getNodeNames(
    fixture: ComponentFixture<AngularTreeComponentAngularTreeBasicExampleComponent>,
  ): string[] {
    return Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll(
        'tree-node-content',
      ),
      (node) => node.textContent?.trim() ?? '',
    );
  }

  function getToggleButton(
    fixture: ComponentFixture<AngularTreeComponentAngularTreeBasicExampleComponent>,
    nodeName: string,
  ): HTMLButtonElement | null {
    return (fixture.nativeElement as HTMLElement).querySelector(
      `button.sky-toggle-children[aria-label="${nodeName}"]`,
    );
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AngularTreeComponentAngularTreeBasicExampleComponent],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should show all nodes expanded', async () => {
    const { fixture } = await setupTest();

    expect(getNodeNames(fixture)).toEqual([
      'Animals',
      'Cats',
      'Burmese',
      'Persian',
      'Tabby',
      'Dogs',
      'Beagle',
      'German shepherd',
      'Labrador retriever',
    ]);
  });

  it('should hide child nodes when a parent node is collapsed', async () => {
    const { fixture } = await setupTest();

    getToggleButton(fixture, 'Cats')?.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(getNodeNames(fixture)).toEqual([
      'Animals',
      'Cats',
      'Dogs',
      'Beagle',
      'German shepherd',
      'Labrador retriever',
    ]);

    getToggleButton(fixture, 'Cats')?.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(getNodeNames(fixture)).toContain('Burmese');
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
