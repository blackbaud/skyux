import { Component, inject } from '@angular/core';
import { SkyButton } from '@skyux/forms';
import { SkyToastService, SkyToastType } from '@skyux/toast';

import { CustomToastContext } from './custom-context';
import { CustomToastComponent } from './custom-toast.component';

/**
 * @title Toast with custom content component
 */
@Component({
  selector: 'app-toast-custom-component-example',
  templateUrl: './example.component.html',
  imports: [SkyButton],
})
export class ToastCustomComponentExampleComponent {
  readonly #toastSvc = inject(SkyToastService);

  protected openToast(): void {
    const context = new CustomToastContext(
      'This toast has embedded a custom component for its content.',
    );

    this.#toastSvc.openComponent(
      CustomToastComponent,
      {
        type: SkyToastType.Success,
      },
      [
        {
          provide: CustomToastContext,
          useValue: context,
        },
      ],
    );
  }

  protected closeAll(): void {
    this.#toastSvc.closeAll();
  }
}
