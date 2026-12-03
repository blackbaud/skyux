import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
import { SkyToggleSwitchModule } from '@skyux/forms';

/**
 * @title Toggle switch with basic setup
 */
@Component({
  selector: 'app-forms-toggle-switch-basic-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyToggleSwitchModule],
})
export class FormsToggleSwitchBasicExampleComponent {
  protected readonly formGroup = inject(FormBuilder).group({
    registration: new FormControl(false),
  });

  protected helpPopoverContent =
    'When you open an event, a registration page becomes available online, and admins are able to register people to attend.';
}
