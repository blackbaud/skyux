import { Component } from '@angular/core';
import { SkyHrefModule } from '@skyux/router';

/**
 * @title Router with a custom resolver
 */
@Component({
  selector: 'app-router-href-basic-example',
  templateUrl: './example.component.html',
  styleUrls: ['./example.component.css'],
  imports: [SkyHrefModule],
})
export class RouterHrefBasicExampleComponent {}
