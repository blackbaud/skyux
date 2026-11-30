import { ComponentHarness } from '@angular/cdk/testing';

/**
 * Harness for interacting with a chart's data table modal in tests. Open the
 * modal with `SkyChartHarness.openDataTableModal`.
 * @preview
 */
export class SkyChartTableModalHarness extends ComponentHarness {
  /**
   * @internal
   */
  public static readonly hostSelector = 'sky-chart-table-modal';

  readonly #getBodyCells = this.locatorForAll('.sky-chart-data-table tbody td');
  readonly #getCloseButton = this.locatorFor(
    'button.sky-chart-table-modal-close',
  );
  readonly #getColumnHeaders = this.locatorForAll(
    '.sky-chart-data-table thead th',
  );
  readonly #getEmphasizedSeriesLabels = this.locatorForAll(
    '.sky-chart-data-table thead th.sky-chart-data-table-emphasized-series .sky-chart-data-table-series-label',
  );
  readonly #getSeriesLabels = this.locatorForAll(
    '.sky-chart-data-table thead th .sky-chart-data-table-series-label',
  );
  readonly #getRowHeaders = this.locatorForAll(
    '.sky-chart-data-table tbody th',
  );

  /**
   * Closes the data table modal.
   */
  public async close(): Promise<void> {
    await (await this.#getCloseButton()).click();
  }

  /**
   * Gets the categories, shown as the table's row headers. On a time axis,
   * each category is the formatted date, such as `"Jan 17, 2026"`.
   */
  public async getCategories(): Promise<string[]> {
    const rowHeaders = await this.#getRowHeaders();

    return await Promise.all(rowHeaders.map((header) => header.text()));
  }

  /**
   * Gets the category axis label, shown as the table's corner header.
   */
  public async getCategoryLabel(): Promise<string> {
    const [cornerHeader] = await this.#getColumnHeaders();

    return await cornerHeader.text();
  }

  /**
   * Gets the labels of the emphasized line series, whose values are shown in
   * bold. Only line chart series can be emphasized.
   */
  public async getEmphasizedSeriesLabels(): Promise<string[]> {
    const labels = await this.#getEmphasizedSeriesLabels();

    return await Promise.all(labels.map((label) => label.text()));
  }

  /**
   * Gets the series labels, shown as the table's column headers.
   */
  public async getSeriesLabels(): Promise<string[]> {
    const labels = await this.#getSeriesLabels();

    return await Promise.all(labels.map((label) => label.text()));
  }

  /**
   * Gets the formatted values of the table's body as one array per category
   * row, ordered to match the series labels.
   */
  public async getValues(): Promise<string[][]> {
    const seriesCount = (await this.getSeriesLabels()).length;
    const cells = await this.#getBodyCells();
    const cellText = await Promise.all(cells.map((cell) => cell.text()));

    const rows: string[][] = [];

    for (let i = 0; i < cellText.length; i += seriesCount) {
      rows.push(cellText.slice(i, i + seriesCount));
    }

    return rows;
  }
}
