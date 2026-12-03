import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import {
  SkyButton,
  SkyCheckboxModule,
  SkySelectionBoxModule,
} from '@skyux/forms';
import { SkyIconModule } from '@skyux/icon';
import { SkyWaitModule } from '@skyux/indicators';
import { SkyLookupShowMoreCustomPickerContext } from '@skyux/lookup';
import { SkyModalInstance, SkyModalModule } from '@skyux/modals';

import { map } from 'rxjs/operators';

import { DemoService } from './example.service';
import { Person } from './person';

@Component({
  selector: 'app-picker-modal',
  templateUrl: './picker-modal.component.html',
  styleUrls: ['./picker-modal.component.scss'],
  imports: [
    ReactiveFormsModule,
    SkyButton,
    SkyCheckboxModule,
    SkyIconModule,
    SkyModalModule,
    SkySelectionBoxModule,
    SkyWaitModule,
  ],
})
export class PickerModalComponent {
  protected readonly context = inject(SkyLookupShowMoreCustomPickerContext);
  readonly #formBuilder = inject(FormBuilder);
  readonly #modalInstance = inject(SkyModalInstance);
  readonly #svc = inject(DemoService);

  // This list of people will be rendered as selection boxes.
  protected readonly people = toSignal(
    this.#svc.search('').pipe(map((results) => results.people)),
  );

  // Create a control for each selection box once the people are loaded.
  protected readonly peopleForm = computed(() => {
    const people = this.people();

    if (!people) {
      return undefined;
    }

    return this.#formBuilder.group({
      people: this.#formBuilder.array(
        people.map((item: Person) =>
          this.#formBuilder.control(
            (this.context.initialValue as Person[]).findIndex(
              (initialItem) => initialItem.name === item.name,
            ) >= 0,
            { nonNullable: true },
          ),
        ),
      ),
    });
  });

  protected save(): void {
    // Return a list of selected people to the lookup component.
    const selectedPeople = (this.people() ?? []).filter(
      (_, index) => this.peopleForm()?.value.people?.[index],
    );

    this.#modalInstance.save(selectedPeople);
  }
}
