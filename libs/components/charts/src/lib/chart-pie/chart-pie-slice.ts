import {
  Component,
  effect,
  inject,
  input,
  numberAttribute,
} from '@angular/core';
import { SkyLogService } from '@skyux/core';

/**
 * Defines a single slice of a pie chart. Slice sizes are proportional to
 * their values.
 * @preview
 */
@Component({
  selector: 'sky-chart-pie-slice',
  template: '',
})
export class SkyChartPieSlice {
  /**
   * The text that identifies this slice in the legend, tooltips, and the
   * data table.
   */
  public readonly labelText = input.required<string>();

  /**
   * The value of this slice. Values must be finite and zero or greater.
   */
  public readonly value = input.required<number, unknown>({
    transform: numberAttribute,
  });

  constructor() {
    const logger = inject(SkyLogService);

    // The warning lives on the slice so it repeats only when this slice
    // changes, not when any other slice of the pie does.
    effect(() => {
      const value = this.value();

      if (!Number.isFinite(value) || value < 0) {
        logger.warn(
          `The <sky-chart-pie-slice> labeled "${this.labelText()}" has an ` +
            `invalid value (${value}). Pie chart slices must have finite ` +
            'values of zero or greater.',
        );
      }
    });
  }
}
