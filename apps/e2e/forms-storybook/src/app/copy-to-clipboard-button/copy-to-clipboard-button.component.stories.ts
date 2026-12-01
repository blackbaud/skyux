import type { Meta, StoryObj } from '@storybook/angular';

import { CopyToClipboardButtonComponent } from './copy-to-clipboard-button.component';

export default {
  id: 'copy-to-clipboard-buttoncomponent',
  title: 'Components/Copy To Clipboard Button',
  component: CopyToClipboardButtonComponent,
} as Meta<CopyToClipboardButtonComponent>;
type Story = StoryObj<CopyToClipboardButtonComponent>;
export const CopyToClipboardButton: Story = {};
CopyToClipboardButton.args = {};
