import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SkyInputBoxModule } from '@skyux/forms';

/**
 * @title Input box with a character limit
 */
@Component({
  imports: [ReactiveFormsModule, SkyInputBoxModule],
  selector: 'app-forms-input-box-character-limit-example',
  templateUrl: './example.html',
})
export class FormsInputBoxCharacterLimitExample {
  protected readonly formGroup = new FormGroup({
    nickname: new FormControl('Kelly'),
    bio: new FormControl(
      'Volunteer coordinator for the annual fundraising gala.',
    ),
  });
}
