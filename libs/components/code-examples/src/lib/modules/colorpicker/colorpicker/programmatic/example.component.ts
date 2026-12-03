import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  ValidationErrors,
} from '@angular/forms';
import {
  SkyColorpickerMessage,
  SkyColorpickerMessageType,
  SkyColorpickerModule,
  SkyColorpickerOutput,
} from '@skyux/colorpicker';
import { SkyButton, SkyFormErrorModule } from '@skyux/forms';

import { Subject } from 'rxjs';

function isColorpickerOutput(value: unknown): value is SkyColorpickerOutput {
  return !!(value && typeof value === 'object' && 'rgba' in value);
}

/**
 * @title Interact with a colorpicker programmatically
 */
@Component({
  selector: 'app-colorpicker-programmatic-example',
  templateUrl: './example.component.html',
  imports: [
    ReactiveFormsModule,
    SkyButton,
    SkyColorpickerModule,
    SkyFormErrorModule,
  ],
})
export class ColorpickerProgrammaticExampleComponent {
  protected colorpickerController = new Subject<SkyColorpickerMessage>();
  protected showResetButton = false;

  protected readonly favoriteColor = new FormControl<
    SkyColorpickerOutput | string
  >('#f00', {
    nonNullable: true,
    validators: [
      (control): ValidationErrors | null => {
        return isColorpickerOutput(control.value) &&
          control.value.rgba.alpha < 0.8
          ? { opaque: true }
          : null;
      },
    ],
  });

  protected readonly formGroup = inject(FormBuilder).group({
    favoriteColor: this.favoriteColor,
  });

  protected openColorpicker(): void {
    this.#sendMessage(SkyColorpickerMessageType.Open);
  }

  protected resetColorpicker(): void {
    this.#sendMessage(SkyColorpickerMessageType.Reset);
  }

  protected toggleResetButton(): void {
    this.#sendMessage(SkyColorpickerMessageType.ToggleResetButton);
  }

  #sendMessage(type: SkyColorpickerMessageType): void {
    this.colorpickerController.next({ type });
  }
}
