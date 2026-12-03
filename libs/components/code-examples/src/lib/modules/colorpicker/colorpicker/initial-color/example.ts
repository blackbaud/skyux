import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SkyColorpickerModule, SkyColorpickerOutput } from '@skyux/colorpicker';

/**
 * @title Initial color
 */
@Component({
  selector: 'app-colorpicker-initial-color-example',
  templateUrl: './example.html',
  imports: [ReactiveFormsModule, SkyColorpickerModule],
})
export class ColorpickerInitialColorExample {
  public readonly backgroundColor = new FormControl<
    SkyColorpickerOutput | string | null
  >(null);

  protected readonly swatches = ['#BD4040', '#617FC2', '#60AC68', '#E87134'];
}
