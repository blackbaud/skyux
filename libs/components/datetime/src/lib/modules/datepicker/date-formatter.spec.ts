import { expect } from '@skyux-sdk/testing';

import { SkyDateFormatter } from './date-formatter';

describe('Date formatter', () => {
  afterEach(() => {
    SkyDateFormatter.setLocale('en-US');
  });

  for (const [locale, format] of [
    ['en-AU', 'DD/MM/YYYY'],
    ['en-CA', 'YYYY-MM-DD'],
    ['en-GB', 'DD/MM/YYYY'],
    ['en-NZ', 'DD/MM/YYYY'],
    ['en-US', 'MM/DD/YYYY'],
    ['es', 'DD/MM/YYYY'],
    ['fr-CA', 'YYYY-MM-DD'],
  ]) {
    it(`should use the ${locale} short date format`, () => {
      SkyDateFormatter.setLocale(locale);

      expect(SkyDateFormatter.getPreferredShortDateFormat()).toEqual(format);
    });
  }
});
