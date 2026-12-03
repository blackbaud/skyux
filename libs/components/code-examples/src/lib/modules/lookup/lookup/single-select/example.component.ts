import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  ValidationErrors,
} from '@angular/forms';
import { SkyButton, SkyFormErrorModule, SkyInputBoxModule } from '@skyux/forms';
import { SkyWaitService } from '@skyux/indicators';
import {
  SkyAutocompleteSearchAsyncArgs,
  SkyLookupAddClickEventArgs,
  SkyLookupModule,
  SkyLookupShowMoreConfig,
} from '@skyux/lookup';

import { map, startWith } from 'rxjs/operators';

import { DemoService } from './example.service';
import { Person } from './person';

/**
 * @title Lookup in single select mode
 */
@Component({
  selector: 'app-lookup-single-select-example',
  templateUrl: './example.component.html',
  imports: [
    JsonPipe,
    ReactiveFormsModule,
    SkyButton,
    SkyFormErrorModule,
    SkyInputBoxModule,
    SkyLookupModule,
  ],
})
export class LookupSingleSelectExampleComponent {
  protected readonly favoritesForm = inject(FormBuilder).group({
    favoriteName: new FormControl<Person[]>([{ name: 'Shirley' }], {
      validators: [
        (control: AbstractControl<Person[] | null>): ValidationErrors => {
          if (
            control.value?.some((person) => /e/i.exec(person.name) === null)
          ) {
            return { letterE: true };
          }

          return {};
        },
      ],
    }),
  });

  // In single select mode, the lookup updates its value after an item is added
  // without marking the view for check, so read form state through signals.
  protected readonly formValue = toSignal(
    this.favoritesForm.valueChanges.pipe(startWith(this.favoritesForm.value)),
    { requireSync: true },
  );

  protected readonly hasLetterEError = toSignal(
    this.favoritesForm.statusChanges.pipe(
      startWith(this.favoritesForm.status),
      map(() => this.favoritesForm.controls.favoriteName.hasError('letterE')),
    ),
    { requireSync: true },
  );

  protected readonly showMoreConfig: SkyLookupShowMoreConfig = {
    nativePickerConfig: {
      selectionDescriptor: 'names',
    },
  };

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

  protected onSubmit(): void {
    alert('Form submitted with: ' + JSON.stringify(this.favoritesForm.value));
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
    };

    this.#waitSvc.blockingWrap(this.#svc.addPerson(person)).subscribe(() => {
      args.itemAdded({
        item: person,
      });
    });
  }
}
