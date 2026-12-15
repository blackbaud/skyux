import { Component, computed, input } from '@angular/core';
import { SkyKeyInfoLayoutType, SkyKeyInfoModule } from '@skyux/indicators';

/**
 * @title Key info with help key
 */
@Component({
  selector: 'app-indicators-key-info-help-key-example',
  templateUrl: './example.component.html',
  imports: [SkyKeyInfoModule],
})
export class IndicatorsKeyInfoHelpKeyExampleComponent {
  public readonly value = input(575);

  protected readonly layout = computed<SkyKeyInfoLayoutType>(() =>
    this.value() >= 100 ? 'vertical' : 'horizontal',
  );
}
