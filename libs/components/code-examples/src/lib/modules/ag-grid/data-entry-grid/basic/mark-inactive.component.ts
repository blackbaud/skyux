import { Component, computed, input } from '@angular/core';
import { SkyButton } from '@skyux/forms';

@Component({
  selector: 'app-mark-inactive',
  templateUrl: './mark-inactive.component.html',
  imports: [SkyButton],
})
export class MarkInactiveComponent {
  public readonly name = input.required<string>();

  protected readonly markInactiveAriaLabel = computed(
    () => `Mark ${this.name()} inactive`,
  );

  protected markInactive(): void {
    console.error(`Mark inactive action clicked for ${this.name()}`);
  }
}
