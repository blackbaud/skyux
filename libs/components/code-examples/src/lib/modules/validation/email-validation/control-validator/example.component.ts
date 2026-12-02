import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { SkyInputBoxModule } from '@skyux/forms';
import { SkyValidators } from '@skyux/validation';

/**
 * @title Email validation on reactive form controls
 */
@Component({
  selector: 'app-validation-email-validation-control-validator-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyInputBoxModule],
})
export class ValidationEmailValidationControlValidatorExampleComponent {
  protected readonly formGroup = inject(FormBuilder).group({
    email: new FormControl<string | undefined>(undefined, [
      Validators.required,
      SkyValidators.email,
    ]),
  });
}
