import { Component, computed, signal } from '@angular/core';
import { SkyDropdownModule } from '@skyux/popovers';

import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

import { AgGridDemoRow } from './data';

@Component({
  selector: 'app-context-menu',
  templateUrl: './context-menu.component.html',
  imports: [SkyDropdownModule],
})
export class ContextMenuComponent implements ICellRendererAngularComp {
  readonly #name = signal<string | undefined>(undefined);

  protected readonly contextMenuAriaLabel = computed(
    () => `Context menu for ${this.#name()}`,
  );
  protected readonly deleteAriaLabel = computed(() => `Delete ${this.#name()}`);
  protected readonly markInactiveAriaLabel = computed(
    () => `Mark ${this.#name()} inactive`,
  );
  protected readonly moreInfoAriaLabel = computed(
    () => `More info for ${this.#name()}`,
  );

  public agInit(params: ICellRendererParams<AgGridDemoRow>): void {
    this.#name.set(params.data?.name);
  }

  public refresh(): boolean {
    return false;
  }

  protected actionClicked(action: string): void {
    console.error(`${action} clicked for ${this.#name()}`);
  }
}
