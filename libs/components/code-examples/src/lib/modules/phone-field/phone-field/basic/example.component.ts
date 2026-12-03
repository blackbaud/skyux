import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SkyInputBoxModule } from '@skyux/forms';
import { SkyPhoneFieldModule } from '@skyux/phone-field';

/**
 * @title Phone field with basic setup
 */
@Component({
  selector: 'app-phone-field-basic-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyInputBoxModule, SkyPhoneFieldModule],
})
export class PhoneFieldBasicExampleComponent {
  readonly #formBuilder = inject(FormBuilder);

  public readonly phoneControl = this.#formBuilder.control<string | undefined>(
    undefined,
    {
      validators: Validators.required,
    },
  );

  protected readonly phoneForm = this.#formBuilder.group({
    phoneControl: this.phoneControl,
  });
}
