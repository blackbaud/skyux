import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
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
  protected readonly formGroup = new FormGroup({
    dob: new FormControl<Date | SkyFuzzyDate | null>(new Date(1955, 10, 5), {
      validators: Validators.required,
    }),
  });

  protected get fuzzyDateForDisplay(): string {
    return JSON.stringify(this.formGroup.controls.dob.value);
  }
}
