import { Component, input } from '@angular/core';
import { SkyNumericModule, SkyNumericOptions } from '@skyux/core';
import { SkyDescriptionListModule } from '@skyux/layout';

/**
 * @title Numeric pipe with basic setup
 */
@Component({
  selector: 'app-core-numeric-basic-example',
  templateUrl: './example.component.html',
  imports: [SkyDescriptionListModule, SkyNumericModule],
})
export class CoreNumericBasicExampleComponent {
  public readonly defaultValue = input(1000000);
  public readonly configuredValue = input(1234567);
  public readonly numericOptions = input<SkyNumericOptions>({
    digits: 3,
    format: 'currency',
    iso: 'JPY',
  });
}
