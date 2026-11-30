import { HarnessPredicate } from '@angular/cdk/testing';
import { SkyComponentHarness } from '@skyux/core/testing';

import { SkyChartDataPointHarnessFilters } from './chart-data-point-harness-filters';

/**
 * Harness for interacting with a chart data point (for example, a bar or a
 * line point) in tests.
 * @preview
 */
export class SkyChartDataPointHarness extends SkyComponentHarness {
  /**
   * @internal
   */
  public static readonly hostSelector = '.sky-chart-data-point';

  /**
   * Gets a `HarnessPredicate` that can be used to search for a
   * `SkyChartDataPointHarness` that meets certain criteria.
   * @preview
   */
  public static with(
    filters: SkyChartDataPointHarnessFilters,
  ): HarnessPredicate<SkyChartDataPointHarness> {
    // Data points are generated from the chart's data, so consumers cannot
    // set `data-sky-id` on them.
    return new HarnessPredicate(SkyChartDataPointHarness, filters)
      .addOption(
        'category',
        filters.category,
        async (harness, category) =>
          await HarnessPredicate.stringMatches(
            await harness.getCategory(),
            category,
          ),
      )
      .addOption(
        'seriesLabelText',
        filters.seriesLabelText,
        async (harness, text) =>
          await HarnessPredicate.stringMatches(
            await harness.getSeriesLabelText(),
            text,
          ),
      );
  }

  /**
   * Clicks the data point, which emits the chart's `dataPointClick` event.
   */
  public async click(): Promise<void> {
    // The data point ignores pointer events so the canvas beneath it handles
    // hover. A real click would land on the canvas and could hit an
    // overlapping point, so the event is dispatched on this data point.
    await (await this.host()).dispatchEvent('click');
  }

  /**
   * Gets the category the data point is plotted against. On a time axis, the category is the formatted date as the data table
   * shows it, such as `"Jan 17, 2026"`.
   */
  public async getCategory(): Promise<string> {
    return (await (
      await this.host()
    ).getAttribute('data-sky-chart-category')) as string;
  }

  /**
   * Gets the label text of the data point's series.
   */
  public async getSeriesLabelText(): Promise<string> {
    return (await (
      await this.host()
    ).getAttribute('data-sky-chart-series')) as string;
  }
}
