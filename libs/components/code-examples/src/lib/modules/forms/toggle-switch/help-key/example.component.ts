import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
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
  protected readonly formGroup = new FormGroup({
    registration: new FormControl(false),
  });
}
