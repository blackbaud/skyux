import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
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
  protected readonly formGroup = new FormGroup({
    bold: new FormControl(false),
    italic: new FormControl(false),
    underline: new FormControl(false),
  });

  protected onSubmit(): void {
    console.log(this.formGroup.value);
  }
}
