import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
import { SkyButton, SkyCheckboxModule } from '@skyux/forms';

/**
 * @title Icon checkbox group
 */
@Component({
  selector: 'app-forms-checkbox-icon-group-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyButton, SkyCheckboxModule],
})
export class FormsCheckboxIconGroupExampleComponent {
  protected readonly formGroup = inject(FormBuilder).group({
    bold: new FormControl(false),
    italic: new FormControl(false),
    underline: new FormControl(false),
  });

  protected onSubmit(): void {
    console.log(this.formGroup.value);
  }
}
