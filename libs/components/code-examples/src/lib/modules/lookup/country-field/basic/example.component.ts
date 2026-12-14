import { Component } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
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

  protected readonly countryForm = new FormGroup({
    country: this.countryControl,
  });
}
