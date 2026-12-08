import {
  afterRenderEffect,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  type ChartConfiguration,
  type ChartType,
  LinearScale,
  LineController,
  LineElement,
  LogarithmicScale,
  PieController,
  type Plugin,
  PointElement,
  Tooltip,
  type TooltipModel,
} from 'chart.js';
import { fromEvent } from 'rxjs';

import { type SkyChartDataPointSeries } from '../chart-data-points/chart-data-point-series';
import { SkyChartDataPoints } from '../chart-data-points/chart-data-points';
import { type SkyChartJsDataPointIndex } from '../chart-js-plugins/chart-js-data-point-index';
import { measureDataPoints } from '../chart-js-plugins/data-point-geometry';
import { createDataPointPlugin } from '../chart-js-plugins/data-point-plugin';
import { SkyChartTableService } from '../chart-table/chart-table-service';

import { SkyChartTimeScale } from './chart-js-time-scale';

Chart.register(
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  LineController,
  LineElement,
  LogarithmicScale,
  PieController,
  PointElement,
  SkyChartTimeScale,
  Tooltip,
);

/**
 * A Chart.js configuration with a required `options` object. Plot components
 * always build a complete `options`, so requiring it here keeps the render
 * loop free of undefined checks.
 * @internal
 */
export type SkyChartJsConfig<TType extends ChartType = ChartType> =
  ChartConfiguration<TType> & {
    options: NonNullable<ChartConfiguration<TType>['options']>;
  };

/**
 * Renders a Chart.js chart onto a canvas and manages its lifecycle (create,
 * update, and destroy) from a reactive configuration. Plot components such as
 * `sky-chart-bar` build the configuration and delegate rendering here.
 * @internal
 */
@Component({
  imports: [SkyChartDataPoints],
  selector: 'sky-chart-js',
  styleUrl: './chart-js.scss',
  templateUrl: './chart-js.html',
})
export class SkyChartJs<TType extends ChartType = ChartType> {
  /**
   * The Chart.js configuration to render.
   */
  public readonly config = input.required<SkyChartJsConfig<TType>>();

  /**
   * Whether clicking a data point performs an action.
   */
  public readonly dataPointsClickable = input(false);

  /**
   * Fires when the user clicks a data point, or presses Enter or Space while a
   * data point has focus.
   */
  public readonly dataPointClick = output<SkyChartJsDataPointIndex>();

  protected readonly chartRef = viewChild.required('chartRef', {
    read: ElementRef,
  });

  protected readonly series = signal<SkyChartDataPointSeries[]>([]);

  protected readonly horizontal = computed(
    () => this.config().options.indexAxis === 'y',
  );

  protected readonly chartType = computed(() =>
    this.config().type === 'line' ? 'line' : 'bar',
  );

  readonly #tableSvc = inject(SkyChartTableService);

  readonly #dataPointPlugin = createDataPointPlugin({
    isClickable: () => this.dataPointsClickable(),
    onClick: (dataPoint) => this.dataPointClick.emit(dataPoint),
    onUpdate: (chart) =>
      this.series.set(
        measureDataPoints(chart, this.#tableSvc.table(), this.horizontal()),
      ),
  });

  // Chart.js draws text on a canvas, so text drawn before a web font loads
  // keeps the fallback font. Updating the chart redraws the text but not the
  // layout, because each scale caches its label widths by font string, which
  // doesn't change when the font file arrives. The chart is recreated instead
  // so its axes are sized for the loaded font. See "Loading Fonts" in
  // https://www.chartjs.org/docs/latest/general/fonts.html.
  readonly #fontsLoaded = toSignal(
    fromEvent(inject(DOCUMENT).fonts, 'loadingdone'),
  );

  #chart: Chart<TType> | undefined;
  #chartFontsLoaded: Event | undefined;
  #focusedDataPoint: SkyChartJsDataPointIndex | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.#chart?.destroy();
      this.#chart = undefined;
    });

    afterRenderEffect(() => {
      const config = this.config();

      // Data point labels come from the formatted data table, so re-render
      // when it changes.
      this.#tableSvc.table();
      const fontsLoaded = this.#fontsLoaded();
      let tooltipShown = false;

      if (this.#chart && fontsLoaded !== this.#chartFontsLoaded) {
        // The tooltip plugin is always registered (see above).
        tooltipShown =
          (this.#chart.tooltip as TooltipModel<TType>).getActiveElements()
            .length > 0;
        this.#chart.destroy();
        this.#chart = undefined;
      }

      if (this.#chart) {
        this.#chart.data = config.data;
        this.#chart.options = config.options;
        this.#chart.update();
      } else {
        this.#chart = new Chart<TType>(this.chartRef().nativeElement, {
          ...config,
          // The plugin handles any chart type; Chart.js's plugin type is
          // invariant in the chart type, so it must be narrowed here.
          plugins: [this.#dataPointPlugin.plugin as Plugin<TType>],
        });
        this.#chartFontsLoaded = fontsLoaded;

        // A new chart starts without a tooltip, and the focused data point
        // keeps focus, so no focus change would show its tooltip again.
        if (tooltipShown) {
          this.#dataPointPlugin.setFocusedDataPoint(this.#focusedDataPoint);
        }
      }
    });
  }

  protected onDataPointFocusChange(
    dataPoint: SkyChartJsDataPointIndex | undefined,
  ): void {
    this.#focusedDataPoint = dataPoint;
    this.#dataPointPlugin.setFocusedDataPoint(dataPoint);
  }

  protected onTooltipDismiss(): void {
    this.#dataPointPlugin.dismissTooltip();
  }
}
