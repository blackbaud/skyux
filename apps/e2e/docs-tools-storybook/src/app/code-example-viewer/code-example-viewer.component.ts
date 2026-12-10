import { Component } from '@angular/core';
import { SkyDocsCodeExampleViewerModule } from '@skyux/docs-tools';

@Component({
  selector: 'app-greeting-example',
  template: `<p>Hello, from the greeting example.</p>`,
})
class GreetingExampleComponent {}

@Component({
  imports: [SkyDocsCodeExampleViewerModule],
  selector: 'app-code-example-viewer',
  templateUrl: './code-example-viewer.component.html',
  styleUrls: ['./code-example-viewer.component.scss'],
})
export class CodeExampleViewerComponent {
  protected readonly greetingExample = GreetingExampleComponent;

  protected readonly files: Record<string, string> = {
    'example.html': `<p>Hello, from the greeting example.</p>\n`,
    'example.ts': `import { Component } from '@angular/core';

@Component({
  selector: 'app-greeting-example',
  templateUrl: './example.html',
})
export class GreetingExampleComponent {}
`,
  };
}
