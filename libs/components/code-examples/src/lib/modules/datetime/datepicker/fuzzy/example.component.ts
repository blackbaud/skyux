import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { SkyCode } from '@skyux/code';
import { SkyDatepickerModule, SkyFuzzyDate } from '@skyux/datetime';
import { SkyInputBoxModule } from '@skyux/forms';

import { map, startWith } from 'rxjs';

/**
 * @title Fuzzy datepicker
 */
@Component({
  selector: 'app-datetime-datepicker-fuzzy-example',
  templateUrl: './example.component.html',
  imports: [
    ReactiveFormsModule,
    SkyCode,
    SkyDatepickerModule,
    SkyInputBoxModule,
  ],
})
export class DatetimeDatepickerFuzzyExampleComponent {
  protected readonly formGroup = inject(FormBuilder).group({
    dob: new FormControl<Date | SkyFuzzyDate | null>(new Date(1955, 10, 5), {
      validators: Validators.required,
    }),
  });

  protected readonly fuzzyDateForDisplay = toSignal(
    this.formGroup.controls.dob.valueChanges.pipe(
      startWith(this.formGroup.controls.dob.value),
      map((value) => JSON.stringify(value)),
    ),
    { requireSync: true },
  );

  protected hintText =
    "Include a partial date if you don't have the exact date.";
  protected readonly helpPopoverContent =
    'Your date of birth ensures that your benefits include the supplemental at-home services for your age group.';
}
