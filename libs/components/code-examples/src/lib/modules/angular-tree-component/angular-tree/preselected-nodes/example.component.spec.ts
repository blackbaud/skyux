import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopSkyAnimations } from '@skyux/core';
import { SkyCheckboxHarness } from '@skyux/forms/testing';

import { AngularTreeComponentAngularTreePreselectedNodesExampleComponent } from './example.component';

describe('Angular tree with preselected nodes example', () => {
  async function setupTest(): Promise<{
    fixture: ComponentFixture<AngularTreeComponentAngularTreePreselectedNodesExampleComponent>;
  }> {
    const fixture = TestBed.createComponent(
      AngularTreeComponentAngularTreePreselectedNodesExampleComponent,
    );

    fixture.detectChanges();
    await fixture.whenStable();

    return { fixture };
  }

  // The tree view has no test harness, so locate each node's checkbox through
  // the node's `data-sky-id`.
  async function getCheckbox(
    fixture: ComponentFixture<AngularTreeComponentAngularTreePreselectedNodesExampleComponent>,
    nodeName: string,
  ): Promise<SkyCheckboxHarness> {
    return await TestbedHarnessEnvironment.loader(fixture).getHarness(
      SkyCheckboxHarness.with({
        ancestor: `[data-sky-id="node-${nodeName}"]`,
      }),
    );
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        AngularTreeComponentAngularTreePreselectedNodesExampleComponent,
      ],
      providers: [provideNoopSkyAnimations()],
    });
  });

  it('should select the preselected nodes', async () => {
    const { fixture } = await setupTest();

    for (const nodeName of [
      'Burmese',
      'Persian',
      'Tabby',
      'Labrador retriever',
    ]) {
      await expectAsync(
        (await getCheckbox(fixture, nodeName)).isChecked(),
      ).toBeResolvedTo(true);
    }

    for (const nodeName of ['Beagle', 'German shepherd']) {
      await expectAsync(
        (await getCheckbox(fixture, nodeName)).isChecked(),
      ).toBeResolvedTo(false);
    }
  });

  it('should clear the child nodes when a parent node is cleared', async () => {
    const { fixture } = await setupTest();

    const catsCheckbox = await getCheckbox(fixture, 'Cats');
    await expectAsync(catsCheckbox.isChecked()).toBeResolvedTo(true);

    await catsCheckbox.uncheck();

    for (const nodeName of ['Burmese', 'Persian', 'Tabby']) {
      await expectAsync(
        (await getCheckbox(fixture, nodeName)).isChecked(),
      ).toBeResolvedTo(false);
    }
  });
});
