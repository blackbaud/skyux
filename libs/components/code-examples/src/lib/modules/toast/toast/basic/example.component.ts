import { Component, inject } from '@angular/core';
import { SkyButton } from '@skyux/forms';
import { SkyToastService, SkyToastType } from '@skyux/toast';

/**
 * @title Toast with basic setup
 */
@Component({
  selector: 'app-toast-basic-example',
  templateUrl: './example.component.html',
  imports: [SkyButton],
})
export class ToastBasicExampleComponent {
  readonly #toastSvc = inject(SkyToastService);

  protected openToast(): void {
    this.#toastSvc.openMessage('This is a sample toast message.', {
      type: SkyToastType.Success,
    });
  }

  protected closeAll(): void {
    this.#toastSvc.closeAll();
  }
}
