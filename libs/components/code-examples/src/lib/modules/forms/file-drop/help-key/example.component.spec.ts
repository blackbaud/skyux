import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import {
  SkyFileDropHarness,
  SkyFileItemHarness,
  provideSkyFileAttachmentTesting,
} from '@skyux/forms/testing';

import { FormsFileDropHelpKeyExampleComponent } from './example.component';

describe('File drop with help key example', () => {
  async function setupTest(): Promise<{
    harness: SkyFileDropHarness;
    loader: HarnessLoader;
  }> {
    const fixture = TestBed.createComponent(
      FormsFileDropHelpKeyExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const harness = await loader.getHarness(SkyFileDropHarness);

    fixture.detectChanges();
    await fixture.whenStable();

    return { harness, loader };
  }

  async function getFileNames(loader: HarnessLoader): Promise<string[]> {
    const fileItems = await loader.getAllHarnesses(SkyFileItemHarness);

    return await Promise.all(fileItems.map((item) => item.getFileName()));
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsFileDropHelpKeyExampleComponent],
      providers: [provideSkyFileAttachmentTesting()],
    });
  });

  it('should set initial values', async () => {
    const { harness, loader } = await setupTest();

    await expectAsync(harness.getLabelText()).toBeResolvedTo('Logo image');
    await expectAsync(harness.getHintText()).toBeResolvedTo('5 MB maximum');
    await expectAsync(harness.isRequired()).toBeResolvedTo(true);
    await expectAsync(harness.isStacked()).toBeResolvedTo(true);
    await expectAsync(getFileNames(loader)).toBeResolvedTo([]);
  });

  it('should list uploaded files and links', async () => {
    const { harness, loader } = await setupTest();

    await harness.loadFiles([
      new File([], 'logo.png', { type: 'image/png' }),
      new File([], 'banner.png', { type: 'image/png' }),
    ]);
    await harness.enterLinkUploadText('https://example.com/logo.png');
    await harness.clickLinkUploadDoneButton();

    await expectAsync(getFileNames(loader)).toBeResolvedTo([
      'logo.png',
      'banner.png',
      'https://example.com/logo.png',
    ]);
  });

  it('should not list files that begin with the letter "a"', async () => {
    const { harness, loader } = await setupTest();

    await harness.loadFiles([
      new File([], 'aWrongFile.png', { type: 'image/png' }),
      new File([], 'logo.png', { type: 'image/png' }),
    ]);

    await expectAsync(harness.hasValidateFnError()).toBeResolvedTo(true);
    await expectAsync(getFileNames(loader)).toBeResolvedTo(['logo.png']);
  });

  it('should remove a deleted file from the list', async () => {
    const { harness, loader } = await setupTest();

    await harness.loadFiles([
      new File([], 'logo.png', { type: 'image/png' }),
      new File([], 'banner.png', { type: 'image/png' }),
    ]);

    await (
      await loader.getHarness(SkyFileItemHarness.with({ fileName: 'logo.png' }))
    ).clickDeleteButton();

    await expectAsync(getFileNames(loader)).toBeResolvedTo(['banner.png']);
  });
});
