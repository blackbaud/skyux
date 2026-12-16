import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SkyRadioModule } from '@skyux/forms';

interface Item {
  iconName: string;
  label: string;
  name: string;
}

/**
 * @title Radio group with icons
 */
@Component({
  selector: 'app-forms-radio-icon-example',
  templateUrl: './example.component.html',
  imports: [ReactiveFormsModule, SkyRadioModule],
})
export class FormsRadioIconExampleComponent {
  protected views: Item[] = [
    { iconName: 'table', label: 'Table', name: 'table' },
    { iconName: 'text-number-list-ltr', label: 'List', name: 'list' },
    { iconName: 'location', label: 'Map', name: 'map' },
  ];

  protected readonly formGroup = new FormGroup({
    myView: new FormControl(this.views[0].name),
  });
}
