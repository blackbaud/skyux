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
 * @title URL validation on reactive form controls
 */
@Component({
  selector: 'app-validation-url-validation-control-validator-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyInputBoxModule],
})
export class ValidationUrlValidationControlValidatorExampleComponent {
  protected readonly formGroup = inject(FormBuilder).group({
    url: new FormControl<string | undefined>(undefined, [
      Validators.required,
      SkyValidators.url({
        rulesetVersion: 2,
      }),
    ]),
  });
}
