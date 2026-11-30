import { InjectionToken } from '@angular/core';

import { type SkyChartAxisCategory } from './chart-axis-category';
import { type SkyChartAxisCategoryTime } from './chart-axis-category-time';

/**
 * Either kind of category axis a cartesian plot accepts.
 * @internal
 */
export type SkyChartAxisCategoryVariant =
  | SkyChartAxisCategory
  | SkyChartAxisCategoryTime;

/**
 * Provided by every category axis component so plots can query them together.
 * @internal
 */
export const SKY_CHART_CATEGORY_AXIS =
  new InjectionToken<SkyChartAxisCategoryVariant>('SKY_CHART_CATEGORY_AXIS');
