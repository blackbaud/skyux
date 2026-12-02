import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
} from '@angular/forms';
import { SkyButton, SkyCheckboxModule } from '@skyux/forms';

/**
 * @title Standard checkboxes
 */
@Component({
  selector: 'app-forms-checkbox-basic-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyButton, SkyCheckboxModule],
})
export class FormsCheckboxBasicExampleComponent {
  readonly #formBuilder = inject(FormBuilder);

  protected readonly contactMethod = this.#formBuilder.group(
    {
      email: new FormControl(false),
      phone: new FormControl(false),
      text: new FormControl(false),
    },
    {
      validators: (control: AbstractControl): ValidationErrors | null => {
        const group = control as FormGroup;
        const email = group.controls['email'];
        const phone = group.controls['phone'];
        const text = group.controls['text'];

        if (email.value && !phone.value && !text.value) {
          return { emailOnly: true };
        } else {
          return null;
        }
      },
    },
  );

  protected readonly formGroup = this.#formBuilder.group({
    contactMethod: this.contactMethod,
    terms: new FormControl(false),
  });

  protected onSubmit(): void {
    this.formGroup.markAllAsTouched();

    console.log(this.formGroup.value);
  }
}
