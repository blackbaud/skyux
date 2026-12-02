import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { SkyCode } from '@skyux/code';
import { SkyDatepickerModule } from '@skyux/datetime';
import { SkyInputBoxModule } from '@skyux/forms';

function validateDate(
  control: AbstractControl<Date | string | null>,
): ValidationErrors | null {
  const date = control.value;
  if (date instanceof Date) {
    const day = date?.getDay();

    return day !== undefined && (day === 0 || day === 6)
      ? {
          invalidWeekend: true,
        }
      : null;
  }
  return null;
}

/**
 * @title Datepicker with basic setup
 */
@Component({
  selector: 'app-datetime-datepicker-basic-example',
  templateUrl: './example.component.html',
  imports: [
    JsonPipe,
    ReactiveFormsModule,
    SkyCode,
    SkyDatepickerModule,
    SkyInputBoxModule,
  ],
})
export class DatetimeDatepickerBasicExampleComponent {
  protected readonly startDate = new FormControl<Date | string | null>(
    new Date('10/12/2001'),
    {
      validators: [Validators.required, validateDate],
    },
  );

  protected readonly formGroup = inject(FormBuilder).group({
    startDate: this.startDate,
  });

  protected hintText = 'Must be before your 1 year anniversary.';

  protected readonly helpPopoverContent =
    'If you need help with registration, choose a date at least 8 business days after you arrive. The process takes up to 7 business days from the start date.';
}
