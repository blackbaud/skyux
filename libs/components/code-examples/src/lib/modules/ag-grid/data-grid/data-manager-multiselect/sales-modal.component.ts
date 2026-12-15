import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SkyFilterBarFilterValue,
  SkyFilterItemModal,
  SkyFilterItemModalInstance,
} from '@skyux/filter-bar';
import { SkyButton, SkyCheckboxModule } from '@skyux/forms';
import { SkyModalModule } from '@skyux/modals';

@Component({
  selector: 'app-sales-modal',
  templateUrl: './sales-modal.component.html',
  imports: [FormsModule, SkyButton, SkyCheckboxModule, SkyModalModule],
})
export class SalesModalComponent implements SkyFilterItemModal {
  public readonly modalInstance = inject(SkyFilterItemModalInstance);

  readonly #context = this.modalInstance.context;

  protected readonly hideSales = signal(!!this.#context.filterValue?.value);
  protected readonly modalLabel = this.#context.filterLabelText;

  protected applyFilters(): void {
    let result: SkyFilterBarFilterValue | undefined;

    if (this.hideSales()) {
      result = {
        value: true,
        displayValue: 'True',
      };
    }

    this.modalInstance.save({ filterValue: result });
  }

  protected cancel(): void {
    this.modalInstance.cancel();
  }
}
