import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SkyButton, SkyCheckboxModule } from '@skyux/forms';
import { SkyCardModule } from '@skyux/layout';
import { SkyDropdownModule } from '@skyux/popovers';

/**
 * @title Card with basic setup
 */
@Component({
  selector: 'app-layout-card-basic-example',
  templateUrl: './example.component.html',
  imports: [
    FormsModule,
    SkyButton,
    SkyCardModule,
    SkyCheckboxModule,
    SkyDropdownModule,
  ],
})
export class LayoutCardBasicExampleComponent {
  protected readonly showAction = signal(true);
  protected readonly showCheckbox = signal(true);
  protected readonly showContent = signal(true);
  protected readonly showTitle = signal(true);

  protected triggerAlert(): void {
    alert('Action clicked!');
  }
}
