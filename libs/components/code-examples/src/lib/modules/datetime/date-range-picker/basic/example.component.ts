import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  ValidationErrors,
} from '@angular/forms';
import {
  SkyDateRangeCalculation,
  SkyDateRangeCalculatorId,
  SkyDateRangePickerModule,
} from '@skyux/datetime';

import { map } from 'rxjs';

function dateRangeExcludesWeekend(
  control: AbstractControl<SkyDateRangeCalculation>,
): ValidationErrors | null {
  const startDate = control.value.startDate;
  const endDate = control.value.endDate;

  const isWeekend = (value: unknown): boolean => {
    return (
      value instanceof Date && (value.getDay() === 6 || value.getDay() === 0)
    );
  };

  if (isWeekend(startDate) || isWeekend(endDate)) {
    return { dateWeekend: true };
  }

  return null;
}

/**
 * @title Date range picker with basic setup
 */
@Component({
  selector: 'app-datetime-date-range-picker-basic-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyDateRangePickerModule],
})
export class DatetimeDateRangePickerBasicExampleComponent {
  protected dateFormat: string | undefined;
  protected disabled = false;
  protected hintText =
    'Donations received today are updated at the top of each hour.';
  protected labelText = 'Last donation';

  protected lastDonation = new FormControl<SkyDateRangeCalculation>(
    {
      value: {
        calculatorId: SkyDateRangeCalculatorId.AnyTime,
      },
      disabled: this.disabled,
    },
    {
      nonNullable: true,
      validators: [dateRangeExcludesWeekend],
    },
  );

  protected formGroup = inject(FormBuilder).group({
    lastDonation: this.lastDonation,
  });

  // The picker updates the control after a delay, so derive the error state
  // from status changes to keep it in sync under OnPush change detection.
  protected readonly hasDateWeekendError = toSignal(
    this.lastDonation.statusChanges.pipe(
      map(() => this.lastDonation.hasError('dateWeekend')),
    ),
    { initialValue: false },
  );
}
