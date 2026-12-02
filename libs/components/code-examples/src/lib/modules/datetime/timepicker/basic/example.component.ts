import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { SkyTimepickerModule, SkyTimepickerTimeOutput } from '@skyux/datetime';
import { SkyInputBoxModule } from '@skyux/forms';

function isTimepickerOutput(value: unknown): value is SkyTimepickerTimeOutput {
  return !!(value && typeof value === 'object' && 'minute' in value);
}

function validateTime(
  control: AbstractControl<SkyTimepickerTimeOutput | string>,
): ValidationErrors | null {
  const minute = isTimepickerOutput(control.value)
    ? control.value.minute
    : undefined;

  return minute && minute % 15 !== 0 ? { invalidMinute: true } : null;
}

/**
 * @title Timepicker with basic setup
 */
@Component({
  selector: 'app-datetime-timepicker-basic-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyInputBoxModule, SkyTimepickerModule],
})
export class DatetimeTimepickerBasicExampleComponent {
  protected readonly time = new FormControl<SkyTimepickerTimeOutput | string>(
    '2:45',
    {
      nonNullable: true,
      validators: [Validators.required, validateTime],
    },
  );

  protected readonly formGroup = inject(FormBuilder).group({ time: this.time });

  protected hintText = 'Choose a time that allows for late arrivals.';

  protected readonly helpPopoverContent =
    'Allow time to complete all activities that your team signed up for. All activities take about 30 minutes, except the ropes course, which takes 60 minutes.';
}
