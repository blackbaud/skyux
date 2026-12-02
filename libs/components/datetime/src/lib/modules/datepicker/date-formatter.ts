import moment from 'moment';
// Moment loads locale data on demand with a dynamic `require()`, which esbuild
// does not bundle, so import the locales SKY UX provides translations for,
// plus en-CA, which apps need for its YYYY-MM-DD short date format.
import 'moment/locale/en-au';
import 'moment/locale/en-ca';
import 'moment/locale/en-gb';
import 'moment/locale/en-nz';
import 'moment/locale/es';
import 'moment/locale/fr-ca';

// Importing a locale also makes it moment's global locale, so reset it to
// moment's default. A locale the app set earlier can't be restored instead:
// the published bundle runs these imports before any code in this library.
moment.locale('en');

export class SkyDateFormatter {
  private static defaultLocale = 'en-US';

  private static defaultShortDateFormat = 'MM/DD/YYYY';

  /**
   * Sets moment's global locale.
   */
  public static setLocale(locale: string): void {
    moment.locale(locale || SkyDateFormatter.defaultLocale);
  }

  /**
   * Returns the preferred short date format for the current locale.
   */
  public static getPreferredShortDateFormat(): string {
    /* istanbul ignore next */
    return (
      moment.localeData().longDateFormat('L') ||
      SkyDateFormatter.defaultShortDateFormat
    );
  }

  public format(date: Date, format?: string): string {
    return moment(date.getTime()).format(format);
  }

  public getDateFromString(
    dateString: string,
    format?: string,
    /* istanbul ignore next */
    strict = false,
  ): Date {
    let momentValue = moment(dateString, format, strict);

    if (!momentValue.isValid()) {
      momentValue = moment(dateString, 'YYYY-MM-DDThh:mm:ss.SZ', strict);
    }

    return momentValue.toDate();
  }

  public dateIsValid(date: Date | undefined): boolean {
    return !!(
      date &&
      date instanceof Date &&
      !isNaN(date.valueOf()) &&
      !isNaN(new Date(date).getDate())
    );
  }
}
