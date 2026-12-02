import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  ValidationErrors,
} from '@angular/forms';
import { SkyColorpickerModule, SkyColorpickerOutput } from '@skyux/colorpicker';
import { SkyButton, SkyFormErrorModule } from '@skyux/forms';

function isColorpickerOutput(value: unknown): value is SkyColorpickerOutput {
  return !!(value && typeof value === 'object' && 'rgba' in value);
}

/**
 * @title Colorpicker with help key
 */
@Component({
  selector: 'app-colorpicker-help-key-example',
  templateUrl: './example.component.html',
  imports: [
    ReactiveFormsModule,
    SkyButton,
    SkyColorpickerModule,
    SkyFormErrorModule,
  ],
})
export class ColorpickerHelpKeyExampleComponent {
  protected swatches: string[] = [
    '#BD4040',
    '#617FC2',
    '#60AC68',
    '#3486BA',
    '#E87134',
    '#DA9C9C',
  ];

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

  protected onSelectedColorChanged(args: SkyColorpickerOutput): void {
    console.log('Reactive form color changed:', args);
  }

  protected submit(): void {
    const controlValue = this.favoriteColor.value;
    const favoriteColor = isColorpickerOutput(controlValue)
      ? controlValue.hex
      : controlValue;

    alert('Your favorite color is: \n' + favoriteColor);
  }
}
