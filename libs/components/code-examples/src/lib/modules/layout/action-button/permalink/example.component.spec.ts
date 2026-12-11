import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SkyActionButtonContainerHarness } from '@skyux/layout/testing';

import { LayoutActionButtonPermalinkExampleComponent } from './example.component';

describe('Action button with permalinks example', () => {
  async function setupTest(): Promise<{
    containerHarness: SkyActionButtonContainerHarness;
  }> {
    await TestBed.configureTestingModule({
      imports: [LayoutActionButtonPermalinkExampleComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(
      LayoutActionButtonPermalinkExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const containerHarness = await loader.getHarness(
      SkyActionButtonContainerHarness,
    );

    return { containerHarness };
  }

  it('should link to a URL', async () => {
    const { containerHarness } = await setupTest();

    const linkButton = await containerHarness.getActionButton({
      header: 'Open a link',
    });

    await expectAsync(linkButton.getDetailsText()).toBeResolvedTo(
      'Open a link.',
    );
    await expectAsync(linkButton.getLink()).toBeResolvedTo(
      'https://www.stackblitz.com/',
    );
  });

  it('should link to a route', async () => {
    const { containerHarness } = await setupTest();

    const routerLinkButton = await containerHarness.getActionButton({
      header: 'Open a router link',
    });

    await expectAsync(routerLinkButton.getDetailsText()).toBeResolvedTo(
      'Open a router link.',
    );

    const link = new URL((await routerLinkButton.getLink()) ?? '');

    expect(link.pathname).toBe('/');
    expect(link.searchParams.get('component')).toBe('MyComponent');
  });
});
