import { JsonPipe } from '@angular/common';
import {
  Component,
  TemplateRef,
  computed,
  inject,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
import { SkyButton, SkyInputBoxModule } from '@skyux/forms';
import { SkyWaitService } from '@skyux/indicators';
import {
  SkyAutocompleteSearchAsyncArgs,
  SkyLookupAddClickEventArgs,
  SkyLookupModule,
  SkyLookupShowMoreConfig,
} from '@skyux/lookup';

import { map } from 'rxjs/operators';

import { DemoService } from './example.service';
import { Person } from './person';

/**
 * @title Lookup with custom search results template
 */
@Component({
  selector: 'app-lookup-result-templates-example',
  templateUrl: './example.component.html',
  imports: [
    JsonPipe,
    ReactiveFormsModule,
    SkyButton,
    SkyInputBoxModule,
    SkyLookupModule,
  ],
})
export class LookupResultTemplatesExampleComponent {
  protected readonly favoritesForm = inject(FormBuilder).group({
    favoriteNames: new FormControl<Person[]>([
      {
        name: 'Shirley',
        formal: 'Ms. Bennett',
      },
    ]),
  });

  protected readonly modalItemTemplate =
    viewChild.required<TemplateRef<unknown>>('modalItemTemplate');

  protected readonly showMoreConfig = computed<SkyLookupShowMoreConfig>(() => ({
    nativePickerConfig: {
      itemTemplate: this.modalItemTemplate(),
      selectionDescriptor: 'names',
    },
  }));

  readonly #svc = inject(DemoService);
  readonly #waitSvc = inject(SkyWaitService);

  constructor() {
    // If you need to execute some logic after the lookup values change,
    // subscribe to Angular's built-in value changes observable.
    this.favoritesForm.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((changes) => {
        console.log('Lookup value changes:', changes);
      });
  }

  protected searchAsync(args: SkyAutocompleteSearchAsyncArgs): void {
    // In a real-world application the search service might return an Observable
    // created by calling HttpClient.get(). Assigning that Observable to the result
    // allows the lookup component to cancel the web request if it does not complete
    // before the user searches again.
    args.result = this.#svc.search(args.searchText).pipe(
      map((result) => ({
        hasMore: result.hasMore,
        items: result.people,
        totalCount: result.totalCount,
      })),
    );
  }

  protected addClick(args: SkyLookupAddClickEventArgs): void {
    const person: Person = {
      name: 'Newman',
      formal: 'Mr. Parker',
    };

    this.#waitSvc.blockingWrap(this.#svc.addPerson(person)).subscribe(() => {
      args.itemAdded({
        item: person,
      });
    });
  }

  protected onSubmit(): void {
    alert('Form submitted with: ' + JSON.stringify(this.favoritesForm.value));
  }
}
