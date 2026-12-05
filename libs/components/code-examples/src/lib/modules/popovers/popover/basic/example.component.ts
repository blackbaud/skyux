import { Component } from '@angular/core';
import { SkyPopoverModule } from '@skyux/popovers';

/**
 * @title Popover with basic setup
 */
@Component({
  selector: 'app-popovers-popover-basic-example',
  templateUrl: './example.component.html',
  imports: [SkyPopoverModule],
})
export class PopoversPopoverBasicExampleComponent {
  protected readonly popoverBody = 'This is a popover.';
  protected readonly popoverTitle = 'Did you know?';
}
