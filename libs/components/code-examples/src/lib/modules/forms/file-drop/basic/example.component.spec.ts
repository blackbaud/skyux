import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import {
  SkyFileDropHarness,
  SkyFileItemHarness,
  provideSkyFileAttachmentTesting,
} from '@skyux/forms/testing';

import { FormsFileDropBasicExampleComponent } from './example.component';

describe('Basic file drop example', () => {
  async function setupTest(options: { dataSkyId: string }): Promise<{
    harness: SkyFileDropHarness;
    loader: HarnessLoader;
  }> {
    TestBed.configureTestingModule({
      providers: [provideSkyFileAttachmentTesting()],
    });
    const fixture = TestBed.createComponent(FormsFileDropBasicExampleComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const harness = await loader.getHarness(
      SkyFileDropHarness.with({ dataSkyId: options.dataSkyId }),
    );

    fixture.detectChanges();
    await fixture.whenStable();

    return { harness, loader };
  }

  async function getFileNames(loader: HarnessLoader): Promise<string[]> {
    const fileItems = await loader.getAllHarnesses(SkyFileItemHarness);

    return await Promise.all(fileItems.map((item) => item.getFileName()));
  }

  async function triggerMaxFilesReachedError(
    harness: SkyFileDropHarness,
  ): Promise<void> {
    // Upload 3 files and then add a link to exceed the limit
    await harness.loadFiles([
      new File([], 'validFile1', { type: 'image/png' }),
      new File([], 'validFile2', { type: 'image/png' }),
      new File([], 'validFile3', { type: 'image/png' }),
    ]);

    await harness.enterLinkUploadText('foo.bar');
    await harness.clickLinkUploadDoneButton();
    await expectAsync(
      harness.hasCustomError('maxNumberOfFilesReached'),
    ).toBeResolvedTo(true);
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsFileDropBasicExampleComponent],
    });
  });

  it('should set initial values', async () => {
    const { harness } = await setupTest({
      dataSkyId: 'logo-upload',
    });

    await expectAsync(harness.getLabelText()).toBeResolvedTo('Logo image');
    await expectAsync(harness.getAcceptedTypes()).toBeResolvedTo(
      'image/png,image/jpeg',
    );
    await expectAsync(harness.getHintText()).toBeResolvedTo(
      'Upload up to 3 files under 50MB.',
    );
    await expectAsync(harness.isStacked()).toBeResolvedTo(true);

    await expectAsync(harness.getLinkUploadHintText()).toBeResolvedTo(
      'Start with http:// or https://',
    );
  });

  it('should not upload invalid files starting with `a`', async () => {
    const { harness, loader } = await setupTest({
      dataSkyId: 'logo-upload',
    });

    const filesToUpload: File[] = [
      new File([], 'aWrongFile', { type: 'image/png' }),
      new File([], 'validFile', { type: 'image/png' }),
    ];

    await harness.loadFiles(filesToUpload);

    await expectAsync(getFileNames(loader)).toBeResolvedTo(['validFile']);
    await expectAsync(harness.hasValidateFnError()).toBeResolvedTo(true);
  });

  it('should not allow more than 3 files to be uploaded', async () => {
    const { harness, loader } = await setupTest({
      dataSkyId: 'logo-upload',
    });

    await triggerMaxFilesReachedError(harness);

    await expectAsync(getFileNames(loader)).toBeResolvedTo([
      'validFile1',
      'validFile2',
      'validFile3',
      'foo.bar',
    ]);

    const validFileItemHarness = await loader.getHarness(
      SkyFileItemHarness.with({ fileName: 'validFile2' }),
    );
    await validFileItemHarness.clickDeleteButton();

    await expectAsync(getFileNames(loader)).toBeResolvedTo([
      'validFile1',
      'validFile3',
      'foo.bar',
    ]);
    await expectAsync(
      harness.hasCustomError('maxNumberOfFilesReached'),
    ).toBeResolvedTo(false);
  });

  it('should set custom form error details', async () => {
    const { harness } = await setupTest({
      dataSkyId: 'logo-upload',
    });

    await triggerMaxFilesReachedError(harness);

    const customFormError = await harness.getCustomError(
      'maxNumberOfFilesReached',
    );

    await expectAsync(customFormError.getErrorText()).toBeResolvedTo(
      'Do not upload more than 3 files.',
    );
  });
});
