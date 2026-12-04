import { Component, signal } from '@angular/core';
import { SkyDropdownModule } from '@skyux/popovers';

import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

import { Item } from './item';

@Component({
  selector: 'app-dashboards-grid-context-menu',
  templateUrl: './dashboards-grid-context-menu.component.html',
  imports: [SkyDropdownModule],
})
export class DashboardGridContextMenuComponent implements ICellRendererAngularComp {
  protected readonly dashboardName = signal('');

  public agInit(params: ICellRendererParams<Item>): void {
    this.dashboardName.set(params.data?.dashboard ?? '');
  }

  public refresh(): boolean {
    return false;
  }
}
