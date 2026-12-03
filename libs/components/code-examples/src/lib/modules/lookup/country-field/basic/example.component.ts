import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { SkyInputBoxModule } from '@skyux/forms';
import { SkyCountryFieldCountry, SkyCountryFieldModule } from '@skyux/lookup';

function validateCountry(
  control: AbstractControl<SkyCountryFieldCountry | undefined>,
): ValidationErrors | null {
  return control.value?.name === 'Mexico' ? { invalidCountry: true } : null;
}

/**
 * @title Country field with basic setup
 */
@Component({
  selector: 'app-lookup-country-field-basic-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyCountryFieldModule, SkyInputBoxModule],
})
export class LookupCountryFieldBasicExampleComponent {
  protected readonly countryControl = new FormControl<
    SkyCountryFieldCountry | undefined
  >(
    {
      name: 'Australia',
      iso2: 'au',
    },
    {
      nonNullable: true,
      validators: [validateCountry, Validators.required],
    },
  );

  protected readonly countryForm = inject(FormBuilder).group({
    country: this.countryControl,
  });

  protected helpPopoverContent =
    'We use the country to validate your passport within 10 business days. You can update it at any time.';
}
