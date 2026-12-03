import { Component, signal } from '@angular/core';
import { SkyButton } from '@skyux/forms';
import { SkyInlineDeleteModule } from '@skyux/layout';

/**
 * @title Inline delete with custom elements
 */
@Component({
  selector: 'app-layout-inline-delete-custom-example',
  templateUrl: './example.component.html',
  styleUrls: ['./example.component.scss'],
  imports: [SkyButton, SkyInlineDeleteModule],
})
export class LayoutInlineDeleteCustomExampleComponent {
  protected readonly deleting = signal(false);
  protected readonly pending = signal(false);

  protected deleteItem(): void {
    this.deleting.set(true);
  }

  protected onCancelTriggered(): void {
    this.deleting.set(false);
  }

  protected onDeleteTriggered(): void {
    setTimeout(() => {
      this.pending.set(false);
      this.deleting.set(false);

      alert(
        'Custom element deletion was triggered. In a real scenario the item would be removed. Item was not removed just for example purposes.',
      );
    }, 3000);

    this.pending.set(true);
  }
}
