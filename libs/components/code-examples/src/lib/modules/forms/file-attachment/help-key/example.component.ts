import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import {
  SkyFileAttachmentClick,
  SkyFileAttachmentModule,
  SkyFileItem,
} from '@skyux/forms';

/**
 * Demonstrates how to create a custom validator function for your form control.
 */
function customValidator(
  control: AbstractControl<SkyFileItem | null | undefined>,
): ValidationErrors | null {
  const fileItem = control.value;

  return fileItem?.file?.name.startsWith('a')
    ? { invalidStartingLetter: true }
    : null;
}

/**
 * @title File attachment with help key
 */
@Component({
  selector: 'app-forms-file-attachment-help-key-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyFileAttachmentModule],
})
export class FormsFileAttachmentHelpKeyExampleComponent {
  protected readonly attachment = new FormControl<
    SkyFileItem | null | undefined
  >(undefined, {
    validators: [Validators.required, customValidator],
  });

  protected readonly formGroup = inject(FormBuilder).group({
    attachment: this.attachment,
  });

  protected maxFileSize = 4000000;

  protected onFileClick($event: SkyFileAttachmentClick): void {
    // Ensure we are only attempting to navigate to locally updated data for download.
    if ($event.file.url.startsWith('data:')) {
      const link = document.createElement('a');
      link.download = $event.file.file.name;
      link.href = $event.file.url;
      link.click();
    }
  }
}
