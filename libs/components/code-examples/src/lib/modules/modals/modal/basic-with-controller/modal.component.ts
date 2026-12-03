import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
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
            labelText="Save"
          />
          <sky-button
            buttonStyle="link"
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

  protected readonly exampleForm = inject(FormBuilder).group({
    value1: new FormControl(this.#context.data?.value1),
  });

  protected cancelForm(): void {
    this.#instance.cancel();
  }

  protected saveForm(): void {
    this.#instance.save({});
  }
}
