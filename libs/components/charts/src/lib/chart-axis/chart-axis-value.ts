import { booleanAttribute, Component, input } from '@angular/core';

import { SkyChartValueFormat } from '../shared/value-format';
import { SkyChartValueScaleType } from '../shared/value-scale-type';
import { optionalNumberAttribute } from './optional-number-attribute';

/**
 * Defines the value axis of a chart, which scales the plotted series and
 * formats their values in axis labels, tooltips, and the data table.
 * @preview
 */
@Component({
  selector: 'sky-chart-axis-value',
  template: '',
})
export class SkyChartAxisValue {
  /**
   * The ISO 4217 currency code used when `format` is `currency`. When unset,
   * currency values format as `USD`.
   */
  public readonly currencyCode = input<string>();

  /**
   * The number of decimal places to display. When unset, the format's
   * locale-aware default is used (for example, two places for most
   * currencies).
   */
  public readonly digits = input(undefined, {
    transform: optionalNumberAttribute,
  });

  /**
   * How to format the axis values in axis labels, tooltips, and the data table.
   * The `percent` format expects fractional values, so `0.25` displays as
   * `25%`.
   * @default 'number'
   */
  public readonly format = input<SkyChartValueFormat>('number');

  /**
   * Whether to hide the axis label.
   */
  public readonly labelHidden = input(false, { transform: booleanAttribute });

  /**
   * The text of the axis label.
   */
  public readonly labelText = input.required<string>();

  /**
   * The highest value to display on the axis. When unset, the axis scales to
   * fit the plotted values.
   */
  public readonly max = input(undefined, {
    transform: optionalNumberAttribute,
  });

  /**
   * The lowest value to display on the axis. When unset, the axis scales to
   * fit the plotted values.
   */
  public readonly min = input(undefined, {
    transform: optionalNumberAttribute,
  });

  /**
   * The scale type for the value axis.
   * @default 'linear'
   */
  public readonly scaleType = input<SkyChartValueScaleType>('linear');
}
