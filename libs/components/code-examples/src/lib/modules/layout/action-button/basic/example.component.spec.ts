import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { SkyActionButtonContainerHarness } from '@skyux/layout/testing';

import { LayoutActionButtonBasicExampleComponent } from './example.component';

describe('Basic action button example', () => {
  async function setupTest(): Promise<{
    containerHarness: SkyActionButtonContainerHarness;
  }> {
    await TestBed.configureTestingModule({
      imports: [LayoutActionButtonBasicExampleComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(
      LayoutActionButtonBasicExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const containerHarness = await loader.getHarness(
      SkyActionButtonContainerHarness,
    );

    return { containerHarness };
  }

  it('should show the action buttons', async () => {
    const { containerHarness } = await setupTest();

    const actionButtons = await containerHarness.getActionButtons();
    expect(actionButtons.length).toBe(2);

    const filterButton = await containerHarness.getActionButton({
      header: 'Build a new list',
    });
    await expectAsync(filterButton.getDetailsText()).toBeResolvedTo(
      'Start from scratch and fine-tune with filters.',
    );
    await expectAsync(filterButton.getIconType()).toBeResolvedTo('filter');

    const openButton = await containerHarness.getActionButton({
      header: 'Open a saved list',
    });
    await expectAsync(openButton.getDetailsText()).toBeResolvedTo(
      'Open a list with filters saved in the web view.',
    );
    await expectAsync(openButton.getIconType()).toBeResolvedTo('folder-open');
  });

  it('should alert when the filter action is clicked', async () => {
    const { containerHarness } = await setupTest();
    const alertSpy = spyOn(window, 'alert');

    const filterButton = await containerHarness.getActionButton({
      header: 'Build a new list',
    });
    await filterButton.click();

    expect(alertSpy).toHaveBeenCalledOnceWith('Filter action clicked');
  });

  it('should alert when the open action is clicked', async () => {
    const { containerHarness } = await setupTest();
    const alertSpy = spyOn(window, 'alert');

    const openButton = await containerHarness.getActionButton({
      header: 'Open a saved list',
    });
    await openButton.click();

    expect(alertSpy).toHaveBeenCalledOnceWith('Open action clicked');
  });
});
