import { type SkyChartValueFormat } from './value-format';
import { createSkyChartValueFormatter } from './value-formatter';

describe('Chart value formatter', () => {
  function format(
    value: number,
    options: {
      format?: SkyChartValueFormat;
      currencyCode?: string;
      digits?: number;
      locale?: string;
    } = {},
  ): string {
    return createSkyChartValueFormatter({
      format: options.format ?? 'number',
      currencyCode: options.currencyCode,
      digits: options.digits,
      locale: options.locale ?? 'en-US',
    })(value);
  }

  it('should format a plain number', () => {
    expect(format(1234567)).toBe('1,234,567');
  });

  it('should format currency using the currency code', () => {
    expect(format(1234.5, { format: 'currency', currencyCode: 'EUR' })).toBe(
      '€1,234.50',
    );
  });

  it('should format percentages from fractional values', () => {
    expect(format(0.25, { format: 'percent' })).toBe('25%');
  });

  it('should default the currency code to USD', () => {
    expect(format(1234.5, { format: 'currency' })).toBe('$1,234.50');
  });

  it('should remove decimal places when digits is zero', () => {
    expect(format(1234.5, { format: 'currency', digits: 0 })).toBe('$1,235');
  });

  it('should force a fixed number of decimal places', () => {
    expect(format(1234, { digits: 2 })).toBe('1,234.00');
  });

  it('should format for the given locale', () => {
    expect(format(1234.5, { locale: 'de-DE' })).toBe('1.234,5');
  });
});
