import type { Meta, StoryObj } from '@storybook/angular';

import { CopyToClipboardComponent } from './copy-to-clipboard.component';

export default {
  id: 'copy-to-clipboardcomponent',
  title: 'Components/Copy To Clipboard',
  component: CopyToClipboardComponent,
} as Meta<CopyToClipboardComponent>;
type Story = StoryObj<CopyToClipboardComponent>;
export const CopyToClipboard: Story = {};
CopyToClipboard.args = {};
