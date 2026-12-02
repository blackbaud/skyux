import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';
import { SkyButton, SkyInputBoxModule } from '@skyux/forms';
import {
  SkyInlineFormButtonLayout,
  SkyInlineFormCloseArgs,
  SkyInlineFormConfig,
  SkyInlineFormModule,
} from '@skyux/inline-form';

interface DemoForm {
  firstName: FormControl<string>;
}

/**
 * @title Inline form with basic setup
 */
@Component({
  selector: 'app-inline-form-basic-example',
  templateUrl: './example.component.html',
  imports: [
    ReactiveFormsModule,
    SkyButton,
    SkyInlineFormModule,
    SkyInputBoxModule,
  ],
})
export class InlineFormBasicExampleComponent {
  protected readonly firstName = signal('Jane');
  public formGroup: FormGroup<DemoForm>;

  protected inlineFormConfig: SkyInlineFormConfig = {
    buttonLayout: SkyInlineFormButtonLayout.SaveCancel,
  };

  protected readonly showForm = signal(false);

  constructor() {
    this.formGroup = inject(FormBuilder).group({
      firstName: new FormControl<string>('', { nonNullable: true }),
    });
  }

  protected onInlineFormClose(args: SkyInlineFormCloseArgs): void {
    if (args.reason === 'save') {
      this.firstName.set(this.formGroup.value.firstName ?? '');
    }

    this.showForm.set(false);
    this.formGroup.patchValue({
      firstName: undefined,
    });
  }

  protected onInlineFormOpen(): void {
    this.showForm.set(true);
    this.formGroup.patchValue({
      firstName: this.firstName(),
    });
  }
}
