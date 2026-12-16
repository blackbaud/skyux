import { type Signal } from '@angular/core';
import {
  type ChartConfiguration as ChartJsConfig,
  type TooltipItem as ChartJsTooltipItem,
} from 'chart.js';

import { SkyChartAxisCategoryTime } from '../chart-axis/chart-axis-category-time';
import { getDisplayCategories } from '../chart-axis/chart-axis-category-utils';
import { SkyChartAxisValue } from '../chart-axis/chart-axis-value';
import { type SkyChartAxisCategoryVariant } from '../chart-axis/chart-category-axis-token';
import type { SkyChartTable } from '../chart-table/chart-table';
import { type SkyChartThemeStyles } from '../shared/chart-theme-styles';
import { createSkyChartValueFormatter } from '../shared/value-formatter';

import {
  fullTimeFormat,
  type SkyChartDateAdapterOptions,
} from './chart-js-date-adapter';
import { SKY_CHART_TIME_SCALE_TYPE } from './chart-js-time-scale';

/**
 * The Chart.js chart types that plot a category axis against one or more value
 * axes and share the helpers in this module.
 */
type CartesianChartType = 'bar' | 'line';

/**
 * The scale key shared by every series' category axis. Cartesian charts always
 * have exactly one category axis, so a single, stable key is sufficient.
 */
export const CATEGORY_AXIS_ID = 'category';

/**
 * The scale key of the value axis. Cartesian charts have exactly one value
 * axis, so a single, stable key is sufficient.
 */
export const VALUE_AXIS_ID = 'value';

/**
 * The `scales` shape of a cartesian chart. Bar and line charts register the
 * same cartesian scale types, so the shape is identical across them.
 */
type ChartJsCartesianScales = NonNullable<
  NonNullable<ChartJsConfig<'bar'>['options']>['scales']
>;

/**
 * The themed visual styling shared by every cartesian scale: grid line, tick,
 * border, and text colors, the tick length, and the tick/title fonts. Category
 * and value scales spread this and add their own structural options (type,
 * position, title text, tick callback, and whether grid lines fill the chart
 * area).
 */
interface ChartJsThemedScaleStyle {
  grid: {
    color: string;
    tickColor: string;
    tickLength: number | undefined;
  };
  border: { color: string };
  ticks: {
    color: string;
    font: {
      size: number | undefined;
      family: string;
      weight: number | undefined;
    };
  };
  title: {
    color: string;
    font: { size: number | undefined; family: string };
    padding: { top: number | undefined; bottom: number | undefined };
  };
}

/**
 * The subset of a cartesian tooltip context the value `label` callback needs.
 * Chart.js types `parsed` and `dataset` as `unknown`/`UnionToIntersection`
 * under a bare generic chart type, so the context is narrowed to this shape.
 */
interface CartesianTooltipContext {
  parsed: Record<'x' | 'y', number>;
  dataset: { label?: string };
  raw: unknown;
}

/**
 * Whether a series value is a floating `[start, end]` range rather than a
 * single number. `Array.isArray` alone does not narrow readonly tuples, so
 * the check is wrapped in an explicit type predicate.
 */
export function isValueRange(
  value: unknown,
): value is readonly [number, number] {
  return Array.isArray(value);
}

/**
 * A value any cartesian series can plot: a number, a floating `[start, end]`
 * range, or `null` for a gap. Each series type accepts a subset of this union.
 */
export type SkyChartCartesianValue = number | readonly [number, number] | null;

/**
 * The shape shared by every cartesian series component (for example,
 * `sky-chart-bar-series` and `sky-chart-line-series`): a label and the values
 * plotted against the category axis.
 */
export interface SkyChartCartesianSeries {
  emphasized?: Signal<boolean>;
  labelText: Signal<string>;
  values: Signal<readonly SkyChartCartesianValue[]>;
}

/**
 * The axes and series a chart needs to render, present only when a category
 * axis, a value axis, and at least one series are all provided, along with a
 * function that formats values as the value axis specifies.
 */
export interface SkyChartCartesianData<
  TSeries extends SkyChartCartesianSeries,
> {
  categoryAxis: SkyChartAxisCategoryVariant;
  valueAxis: SkyChartAxisValue;
  series: readonly TSeries[];
  formatValue: (value: number) => string;
}

/**
 * Resolves the axes and series into the data a chart needs to render, or
 * `undefined` when a required axis or series is missing.
 */
export function resolveCartesianData<TSeries extends SkyChartCartesianSeries>(
  categoryAxis: SkyChartAxisCategoryVariant | undefined,
  valueAxis: SkyChartAxisValue | undefined,
  series: readonly TSeries[],
  locale: string,
): SkyChartCartesianData<TSeries> | undefined {
  if (
    categoryAxis === undefined ||
    valueAxis === undefined ||
    series.length === 0
  ) {
    return undefined;
  }

  const formatValue = createSkyChartValueFormatter({
    format: valueAxis.format(),
    currencyCode: valueAxis.currencyCode(),
    digits: valueAxis.digits(),
    locale,
  });

  return { categoryAxis, valueAxis, series, formatValue };
}

/**
 * Builds the tabular representation of a cartesian chart for the accessible
 * data table, formatting each series' values with the value axis's format.
 * Floating `[start, end]` ranges render as "start – end", and null values
 * render as empty cells, mirroring the gaps in the plot.
 */
export function buildCartesianTable(
  categoryAxis: SkyChartAxisCategoryVariant,
  series: readonly SkyChartCartesianSeries[],
  formatValue: (value: number) => string,
  { locale }: SkyChartDateAdapterOptions,
): SkyChartTable {
  return {
    categoryLabel: categoryAxis.labelText(),
    categories: getDisplayCategories(categoryAxis, locale),
    series: series.map((chartSeries) => ({
      label: chartSeries.labelText(),
      ...(chartSeries.emphasized?.() && { emphasized: true }),
      values: chartSeries
        .values()
        .map((value) => formatCartesianValue(value, formatValue)),
    })),
  };
}

/**
 * Formats a single plotted value: numbers use the value axis's format, a
 * floating `[start, end]` range formats as "start – end", and `null` (a gap)
 * formats as an empty string.
 */
function formatCartesianValue(
  value: SkyChartCartesianValue,
  formatValue: (value: number) => string,
): string {
  // Chart.js draws `undefined` as a gap too, and loosely typed consumer data
  // can contain it despite the value types.
  if (value === null || value === undefined) {
    return '';
  }

  if (isValueRange(value)) {
    return `${formatValue(value[0])} – ${formatValue(value[1])}`;
  }

  return formatValue(value);
}

/**
 * Builds the themed styling shared by every cartesian scale from the resolved
 * theme styles. Building it once keeps every axis visually consistent.
 */
function buildThemedScaleStyle(
  themeStyles: SkyChartThemeStyles,
): ChartJsThemedScaleStyle {
  const { font, text, axis } = themeStyles;

  return {
    grid: {
      color: axis.gridlineColor,
      tickColor: axis.gridlineColor,
      tickLength: axis.tickLength,
    },
    border: {
      color: axis.lineColor,
    },
    ticks: {
      color: text.color,
      font: {
        size: font.size,
        family: font.family,
        weight: font.weight,
      },
    },
    title: {
      color: text.deemphasizedColor,
      font: {
        size: font.size,
        family: font.family,
      },
      padding: {
        top: axis.titleGap,
        bottom: axis.titleGap,
      },
    },
  };
}

/**
 * Restricts a logarithmic value axis's ticks to powers of ten. Chart.js's
 * logarithmic tick generator inserts intermediate ticks within each decade,
 * whose gridlines render at visually uneven intervals; decade-only gridlines
 * read evenly. When the generated ticks span fewer than two decades, they are
 * kept as-is so a narrow range is not left nearly unlabeled.
 */
function keepDecadeLogTicks(axis: { ticks: { value: number }[] }): void {
  const decadeTicks = axis.ticks.filter((tick) => {
    const magnitude = Math.log10(tick.value);

    return Math.abs(magnitude - Math.round(magnitude)) < 1e-9;
  });

  if (decadeTicks.length >= 2) {
    axis.ticks = decadeTicks;
  }
}

/**
 * Builds the category and value axis scales for a cartesian chart. The value
 * axis always draws grid lines across the chart area to aid value comparison;
 * the category axis draws them only when `showCategoryGridLines` is set. Bar
 * charts omit them because lines running between the bars add clutter, while
 * line charts show them so the full grid anchors free-floating points. When
 * `isStacked` is set, both scales stack so that series accumulate into a
 * single bar per category.
 */
export function buildCartesianScales(options: {
  data: SkyChartCartesianData<SkyChartCartesianSeries>;
  isHorizontal: boolean;
  isStacked?: boolean;
  showCategoryGridLines?: boolean;
  themeStyles: SkyChartThemeStyles;
  dateAdapterOptions?: SkyChartDateAdapterOptions;
}): ChartJsCartesianScales {
  const {
    data: { categoryAxis, valueAxis, formatValue },
    isHorizontal,
    isStacked = false,
    showCategoryGridLines = false,
    themeStyles,
    dateAdapterOptions,
  } = options;

  const indexAxis: 'x' | 'y' = isHorizontal ? 'y' : 'x';
  const valueDirection = isHorizontal ? 'x' : 'y';

  const base = buildThemedScaleStyle(themeStyles);

  const scaleType = valueAxis.scaleType();

  const categoryScale = {
    axis: indexAxis,
    position: isHorizontal ? ('left' as const) : ('bottom' as const),
    stacked: isStacked,
    grid: {
      display: true,
      drawTicks: true,
      drawOnChartArea: showCategoryGridLines,
      ...base.grid,
    },
    border: {
      display: true,
      ...base.border,
    },
    ticks: {
      ...base.ticks,
      // A horizontal chart's height grows with its category count, so every
      // label is guaranteed room and none may be dropped. A vertical chart's
      // width is fixed, so its labels must still be skipped when they crowd.
      autoSkip: !isHorizontal,
    },
    title: {
      display: !categoryAxis.labelHidden(),
      text: categoryAxis.labelText(),
      ...base.title,
    },
  };

  return {
    [CATEGORY_AXIS_ID]:
      categoryAxis instanceof SkyChartAxisCategoryTime
        ? {
            ...categoryScale,
            type: SKY_CHART_TIME_SCALE_TYPE,
            time: {
              unit: categoryAxis.timeUnit(),
              tooltipFormat: fullTimeFormat(categoryAxis.timeUnit()),
            },
            adapters: { date: dateAdapterOptions },
            ticks: {
              ...categoryScale.ticks,
              stepSize: categoryAxis.timeStep(),
            },
          }
        : { ...categoryScale, type: 'category' },
    [VALUE_AXIS_ID]: {
      type: scaleType,
      axis: valueDirection,
      position: isHorizontal ? 'bottom' : 'left',
      stacked: isStacked,
      min: valueAxis.min(),
      max: valueAxis.max(),
      ...(scaleType === 'logarithmic' && {
        afterBuildTicks: keepDecadeLogTicks,
      }),
      grid: {
        ...base.grid,
        drawOnChartArea: true,
      },
      border: {
        ...base.border,
      },
      ticks: {
        ...base.ticks,
        padding: 0,
        callback: (tickValue: string | number): string =>
          formatValue(Number(tickValue)),
      },
      title: {
        display: !valueAxis.labelHidden(),
        text: valueAxis.labelText(),
        ...base.title,
      },
    },
  };
}

/**
 * Builds a tooltip `label` callback that formats each point's value using the
 * value axis's format.
 */
export function buildValueTooltipLabel<T extends CartesianChartType>(
  formatValue: (value: number) => string,
  valueDirection: 'x' | 'y',
): (context: ChartJsTooltipItem<T>) => string {
  return (context: ChartJsTooltipItem<T>): string => {
    const item = context as unknown as CartesianTooltipContext;

    // A floating bar carries its [start, end] range in the raw data element;
    // `parsed` holds only the end value.
    const formatted = isValueRange(item.raw)
      ? formatCartesianValue(item.raw, formatValue)
      : formatValue(item.parsed[valueDirection] ?? 0);

    const label = item.dataset.label;

    return label ? `${label}: ${formatted}` : formatted;
  };
}
