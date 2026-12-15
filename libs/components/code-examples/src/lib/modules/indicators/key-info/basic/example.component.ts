import { Component, computed, input } from '@angular/core';
import { SkyKeyInfoLayoutType, SkyKeyInfoModule } from '@skyux/indicators';

/**
 * @title Key info with basic setup
 */
@Component({
  selector: 'app-indicators-key-info-basic-example',
  templateUrl: './example.component.html',
  imports: [SkyKeyInfoModule],
})
export class IndicatorsKeyInfoBasicExampleComponent {
  public readonly value = input(575);

  protected readonly layout = computed<SkyKeyInfoLayoutType>(() =>
    this.value() >= 100 ? 'vertical' : 'horizontal',
  );
}
