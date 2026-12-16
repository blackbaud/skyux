import { Component, signal } from '@angular/core';

import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

import { Contact } from './contact';

/**
 * Cell renderer for contact name links.
 */
@Component({
  selector: 'app-contact-link-cell-renderer',
  template: `<a
    href="/"
    [attr.aria-label]="'View contact details for ' + value()"
    >{{ value() }}</a
  >`,
})
export class ContactLinkCellRendererComponent implements ICellRendererAngularComp {
  protected readonly value = signal('');

  public agInit(params: ICellRendererParams<Contact, string>): void {
    this.value.set(params.value || '');
  }

  public refresh(params: ICellRendererParams<Contact, string>): boolean {
    this.value.set(params.value || '');
    return true;
  }
}
