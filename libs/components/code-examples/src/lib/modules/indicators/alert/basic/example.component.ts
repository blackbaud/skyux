import { Component, input } from '@angular/core';
import { SkyAlertModule } from '@skyux/indicators';

/**
 * @title Alert with basic setup
 */
@Component({
  selector: 'app-indicators-alert-basic-example',
  templateUrl: './example.component.html',
  imports: [SkyAlertModule],
})
export class IndicatorsAlertBasicExampleComponent {
  public readonly days = input(9);

  protected onClosedChange(event: boolean): void {
    alert(`Alert closed with: ${event}`);
  }
}
