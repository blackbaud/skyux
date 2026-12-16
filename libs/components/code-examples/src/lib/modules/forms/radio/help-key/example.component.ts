import { Component } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
} from '@angular/forms';
import { SkyRadioModule } from '@skyux/forms';

interface Item {
  name: string;
  value: string;
  disabled?: boolean;
  hintText?: string;
  helpKey?: string;
}

function validatePaymentMethod(
  control: AbstractControl,
): ValidationErrors | null {
  return control.value === 'check' ? { processingIssue: true } : null;
}

/**
 * @title Radio group with help key
 */
@Component({
  selector: 'app-forms-radio-help-key-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyRadioModule],
})
export class FormsRadioHelpKeyExampleComponent {
  protected hintText = 'Card methods require proof of identification.';

  protected paymentOptions: Item[] = [
    {
      name: 'Cash',
      value: 'cash',
      helpKey: 'cash-help',
    },
    { name: 'Check', value: 'check' },
    { name: 'Apple pay', value: 'apple', disabled: true },
    {
      name: 'Credit',
      value: 'credit',
      hintText: 'A 2% late fee is applied to payments made after the due date.',
    },
    { name: 'Debit', value: 'debit' },
  ];

  protected readonly paymentMethod = new FormControl(
    this.paymentOptions[0].value,
    {
      validators: [validatePaymentMethod],
    },
  );

  protected readonly formGroup = new FormGroup({
    paymentMethod: this.paymentMethod,
  });
}
