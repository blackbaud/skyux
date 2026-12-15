import { Component, computed, input } from '@angular/core';
import { SkyLabelModule } from '@skyux/indicators';

/**
 * @title Label with basic setup
 */
@Component({
  selector: 'app-indicators-label-basic-example',
  templateUrl: './example.component.html',
  imports: [SkyLabelModule],
})
export class IndicatorsLabelBasicExampleComponent {
  public readonly daysUntilDue = input(14);
  public readonly submitted = input(false);

  protected readonly label = computed(() => {
    const days = this.daysUntilDue();

    if (this.submitted()) {
      return {
        type: 'success',
        description: 'completed',
        text: 'Submitted',
      } as const;
    }

    if (days <= 0) {
      return {
        type: 'danger',
        description: 'danger',
        text: 'Overdue',
      } as const;
    }

    if (days <= 7) {
      return {
        type: 'warning',
        description: 'important-warning',
        text: 'Due soon',
      } as const;
    }

    return {
      type: 'info',
      description: 'attention',
      text: 'Incomplete',
    } as const;
  });
}
