import { Component, signal } from '@angular/core';

import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

import { Attachment } from './attachment';

/**
 * Cell renderer for attachment name links.
 */
@Component({
  selector: 'app-attachment-link-cell-renderer',
  template: `<a
    href="/"
    [attr.aria-label]="'View attachment details for ' + value()"
    >{{ value() }}</a
  >`,
})
export class AttachmentLinkCellRendererComponent implements ICellRendererAngularComp {
  protected readonly value = signal('');

  public agInit(params: ICellRendererParams<Attachment, string>): void {
    this.value.set(params.value || '');
  }

  public refresh(params: ICellRendererParams<Attachment, string>): boolean {
    this.value.set(params.value || '');
    return true;
  }
}
