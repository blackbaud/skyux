import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SkyButton, SkyInputBoxModule } from '@skyux/forms';
import { SkyModalInstance, SkyModalModule } from '@skyux/modals';

import { ModalContext } from './modal-context';

@Component({
  imports: [ReactiveFormsModule, SkyButton, SkyInputBoxModule, SkyModalModule],
  template: `
    <form [formGroup]="exampleForm" (submit)="saveForm()">
      <sky-modal headingText="Modal title" helpKey="help.html">
        <sky-modal-content>
          <sky-input-box labelText="Some field">
            <input formControlName="value1" type="text" />
          </sky-input-box>
        </sky-modal-content>
        <sky-modal-footer>
          <sky-button
            buttonStyle="primary"
            buttonType="submit"
            data-sky-id="modal-save-button"
            labelText="Save"
          />
          <sky-button
            buttonStyle="link"
            data-sky-id="modal-cancel-button"
            labelText="Cancel"
            (buttonClick)="cancelForm()"
          />
        </sky-modal-footer>
      </sky-modal>
    </form>
  `,
})
export class ModalComponent {
  readonly #context = inject(ModalContext);
  readonly #instance = inject(SkyModalInstance);

  protected readonly exampleForm = new FormGroup({
    value1: new FormControl(this.#context.data?.value1),
  });

  protected cancelForm(): void {
    this.#instance.cancel();
  }

  protected saveForm(): void {
    this.#instance.save({});
  }
}
