import { Component, inject, signal } from '@angular/core';
import { SkyButton } from '@skyux/forms';
import {
  SkySelectionModalSearchResult,
  SkySelectionModalService,
} from '@skyux/lookup';

import { map } from 'rxjs/operators';

import { ExampleService } from './example.service';
import { Person } from './person';

/**
 * @title Selection modal with basic setup
 */
@Component({
  selector: 'app-lookup-selection-modal-basic-example',
  templateUrl: './example.component.html',
  imports: [SkyButton],
})
export class LookupSelectionModalBasicExampleComponent {
  readonly #searchSvc = inject(ExampleService);
  readonly #selectionModalSvc = inject(SkySelectionModalService);

  protected readonly selectedPeople = signal<Person[]>([]);

  protected showSelectionModal(): void {
    const instance = this.#selectionModalSvc.open({
      descriptorProperty: 'name',
      idProperty: 'id',
      selectionDescriptor: 'person',
      searchAsync: (args) =>
        this.#searchSvc.search(args.searchText).pipe(
          map((results): SkySelectionModalSearchResult => ({
            hasMore: results.hasMore,
            items: results.people,
            totalCount: results.totalCount,
          })),
        ),
      selectMode: 'single',
    });

    instance.closed.subscribe((args) => {
      if (args.reason === 'save') {
        this.selectedPeople.set(args.selectedItems as Person[]);
      }
    });
  }
}
