import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { SkyButton, SkyInputBoxModule } from '@skyux/forms';
import { SkyModalInstance, SkyModalModule } from '@skyux/modals';

let nextId = 21;

@Component({
  selector: 'app-add-item-modal',
  templateUrl: './add-item-modal.component.html',
  imports: [ReactiveFormsModule, SkyButton, SkyInputBoxModule, SkyModalModule],
})
export class AddItemModalComponent {
  protected readonly formGroup = new FormGroup({
    id: new FormControl(`${nextId++}`),
    name: new FormControl('', Validators.required),
  });

  readonly #modal = inject(SkyModalInstance);

  protected close(): void {
    this.#modal.close();
  }

  protected save(): void {
    if (this.formGroup.valid) {
      this.#modal.close(this.formGroup.value, 'save');
    } else {
      this.formGroup.markAllAsTouched();
    }
  }
}
