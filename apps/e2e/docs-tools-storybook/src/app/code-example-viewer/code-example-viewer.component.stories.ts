import type { Meta, StoryObj } from '@storybook/angular';

import { CodeExampleViewerComponent } from './code-example-viewer.component';

export default {
  id: 'code-example-viewercomponent',
  title: 'Components/Code Example Viewer',
  component: CodeExampleViewerComponent,
} as Meta<CodeExampleViewerComponent>;
type Story = StoryObj<CodeExampleViewerComponent>;
export const CodeExampleViewer: Story = {};
CodeExampleViewer.args = {};
