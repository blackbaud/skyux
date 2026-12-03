import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SkyColorpickerModule } from '@skyux/colorpicker';
import { SkyButton, SkyInputBoxModule } from '@skyux/forms';
import { SkyModalInstance, SkyModalModule } from '@skyux/modals';

import { MODAL_TITLE } from './modal-title-token';

@Component({
  selector: 'app-settings-modal',
  templateUrl: './settings-modal.component.html',
  imports: [
    ReactiveFormsModule,
    SkyButton,
    SkyColorpickerModule,
    SkyInputBoxModule,
    SkyModalModule,
  ],
})
export class SettingsModalComponent {
  protected readonly modalInstance = inject(SkyModalInstance);
  protected readonly title = inject(MODAL_TITLE);
  readonly #formBuilder = inject(FormBuilder);

  protected readonly fields = [1, 2, 3, 4, 5].map((i) => `${this.title} ${i}`);

  protected readonly formGroup = this.#formBuilder.group(
    Object.fromEntries(
      this.fields.map((field) => [field, this.#formBuilder.control('')]),
    ),
  );

  constructor() {
    this.modalInstance.closed.subscribe((args) => {
      if (args.reason === 'save') {
        console.log(this.formGroup.value);
      }
    });
  }
}
