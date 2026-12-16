import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import {
  SkyDateRangeCalculation,
  SkyDateRangeCalculatorId,
  SkyDateRangePickerModule,
} from '@skyux/datetime';

/**
 * @title Date range picker with help key
 */
@Component({
  selector: 'app-datetime-date-range-picker-help-key-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyDateRangePickerModule],
})
export class DatetimeDateRangePickerHelpKeyExampleComponent {
  protected dateFormat: string | undefined;

  protected lastDonation = new FormControl<SkyDateRangeCalculation>(
    {
      calculatorId: SkyDateRangeCalculatorId.AnyTime,
    },
    {
      nonNullable: true,
    },
  );

  protected formGroup = new FormGroup({
    lastDonation: this.lastDonation,
  });
}
