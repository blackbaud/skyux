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
  SkyAutonumericOptionsProvider,
} from '@skyux/autonumeric';
import { SkyInputBoxModule } from '@skyux/forms';

import { DemoAutonumericOptionsProvider } from './options-provider';

/**
 * @title Options provider
 */
@Component({
  selector: 'app-autonumeric-options-provider-example',
  templateUrl: './example.component.html',
  providers: [
    {
      provide: SkyAutonumericOptionsProvider,
      useClass: DemoAutonumericOptionsProvider,
    },
  ],
  imports: [ReactiveFormsModule, SkyAutonumericModule, SkyInputBoxModule],
})
export class AutonumericOptionsProviderExampleComponent {
  protected donationOptions: SkyAutonumericOptions = {};

  protected pledgeOptions: SkyAutonumericOptions = {
    decimalPlaces: 0,
  };

  protected readonly formGroup = new FormGroup({
    donationAmount: new FormControl(1234.5678, [Validators.required]),
    pledgeAmount: new FormControl(2345.6789, [Validators.required]),
  });
}
