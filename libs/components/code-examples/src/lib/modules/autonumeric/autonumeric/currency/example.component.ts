import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  SkyAutonumericModule,
  SkyAutonumericOptions,
} from '@skyux/autonumeric';
import { SkyInputBoxModule } from '@skyux/forms';

/**
 * @title Currency
 */
@Component({
  selector: 'app-autonumeric-currency-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyAutonumericModule, SkyInputBoxModule],
})
export class AutonumericCurrencyExampleComponent {
  protected readonly autonumericOptions: SkyAutonumericOptions = {
    currencySymbol: ' €',
    currencySymbolPlacement: 's',
    decimalPlaces: 2,
    decimalCharacter: ',',
    digitGroupSeparator: '',
  };

  protected readonly formGroup = new FormGroup({
    donationAmount: new FormControl(1234.5678, [Validators.required]),
  });
}
