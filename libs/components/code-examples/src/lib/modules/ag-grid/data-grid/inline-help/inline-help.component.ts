import { Component, inject } from '@angular/core';
import { SkyAgGridHeaderInfo } from '@skyux/ag-grid';
import { SkyHelpInlineModule } from '@skyux/help-inline';

@Component({
  selector: 'app-inline-help',
  templateUrl: './inline-help.component.html',
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
  imports: [SkyHelpInlineModule],
})
export class InlineHelpComponent {
  protected readonly displayName = inject(SkyAgGridHeaderInfo).displayName;

  protected onHelpClick(): void {
    alert(`Help was clicked for ${this.displayName}.`);
  }
}
