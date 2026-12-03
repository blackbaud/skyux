import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { SkyCode } from '@skyux/code';
import { SkyDatepickerModule, SkyFuzzyDate } from '@skyux/datetime';
import { SkyInputBoxModule } from '@skyux/forms';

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

  protected hintText =
    "Include a partial date if you don't have the exact date.";
  protected readonly helpPopoverContent =
    'Your date of birth ensures that your benefits include the supplemental at-home services for your age group.';

  protected get fuzzyDateForDisplay(): string {
    return JSON.stringify(this.formGroup.controls.dob.value);
  }
}
