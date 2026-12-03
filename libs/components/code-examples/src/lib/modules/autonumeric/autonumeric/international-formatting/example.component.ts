import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  SkyAutonumericModule,
  SkyAutonumericOptions,
} from '@skyux/autonumeric';
import { SkyInputBoxModule } from '@skyux/forms';

/**
 * @title International formatting
 */
@Component({
  selector: 'app-autonumeric-international-formatting-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyAutonumericModule, SkyInputBoxModule],
})
export class AutonumericInternationalFormattingExampleComponent {
  protected readonly autonumericOptions: SkyAutonumericOptions = {
    decimalCharacter: ',',
    decimalPlaces: 4,
    digitGroupSeparator: '',
  };

  protected readonly formGroup = inject(FormBuilder).group({
    donationAmount: new FormControl(1234.5678, [Validators.required]),
  });
}
