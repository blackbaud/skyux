import { BaseHarnessFilters } from '@angular/cdk/testing';

/**
 * A set of criteria for filtering `SkyChartDataPointHarness` instances.
 * @preview
 */
export interface SkyChartDataPointHarnessFilters extends BaseHarnessFilters {
  /**
   * Only find instances whose category matches the given value. On a time
   * axis, match the formatted date as the data table shows it, such as
   * `"Jan 17, 2026"`.
   */
  category?: string | RegExp;

  /**
   * Only find instances whose series label text matches the given value.
   */
  seriesLabelText?: string | RegExp;
}
