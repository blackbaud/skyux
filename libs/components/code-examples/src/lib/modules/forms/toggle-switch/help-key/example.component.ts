import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
import { SkyToggleSwitchModule } from '@skyux/forms';

/**
 * @title Toggle switch with help key
 */
@Component({
  selector: 'app-forms-toggle-switch-help-key-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyToggleSwitchModule],
})
export class FormsToggleSwitchHelpKeyExampleComponent {
  protected readonly formGroup = inject(FormBuilder).group({
    registration: new FormControl(false),
  });
}
