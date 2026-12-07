import { SkyButtonStyle } from '../button/button-style';

/**
 * The display style of the copy to clipboard button.
 * @preview
 */
export type SkyCopyToClipboardButtonStyle = Extract<
  SkyButtonStyle,
  'default' | 'icon-borderless'
>;
