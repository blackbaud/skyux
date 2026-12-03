import { Component, inject, signal } from '@angular/core';
import { SkyButton } from '@skyux/forms';
import { SkyModalInstance, SkyModalModule } from '@skyux/modals';
import {
  SkySectionedFormMessage,
  SkySectionedFormMessageType,
  SkySectionedFormModule,
} from '@skyux/tabs';

import { Subject } from 'rxjs';

import { AddressFormComponent } from './address-form.component';
import { InformationFormComponent } from './information-form.component';
import { PhoneFormComponent } from './phone-form.component';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  imports: [
    AddressFormComponent,
    InformationFormComponent,
    PhoneFormComponent,
    SkyButton,
    SkyModalModule,
    SkySectionedFormModule,
  ],
})
export class ModalComponent {
  protected readonly activeIndexDisplay = signal<number | undefined>(undefined);
  protected activeTab = true;
  protected sectionedFormController = new Subject<SkySectionedFormMessage>();
  protected readonly tabsHidden = signal(false);

  protected readonly modalInstance = inject(SkyModalInstance);

  protected onIndexChanged(newIndex: number): void {
    this.activeIndexDisplay.set(newIndex);
  }

  protected onTabsVisibleChanged(visible: boolean): void {
    this.tabsHidden.set(!visible);
  }

  protected showTabs(): void {
    this.sectionedFormController.next({
      type: SkySectionedFormMessageType.ShowTabs,
    });
  }
}
