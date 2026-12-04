import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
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
  public readonly phoneControl = new FormControl<string | undefined>(
    undefined,
    {
      validators: Validators.required,
    },
  );

  protected readonly phoneForm = new FormGroup({
    phoneControl: this.phoneControl,
  });
}
