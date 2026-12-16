import { Component } from '@angular/core';
import { SkyButton } from '@skyux/forms';
import { SkyToolbarModule } from '@skyux/layout';

/**
 * @title Toolbar with sections
 */
@Component({
  selector: 'app-layout-toolbar-sectioned-example',
  templateUrl: './example.component.html',
  imports: [SkyButton, SkyToolbarModule],
})
export class LayoutToolbarSectionedExampleComponent {
  protected onButtonClicked(buttonText: string): void {
    alert(buttonText + ' clicked!');
  }
}
