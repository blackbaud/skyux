import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkyInputBoxHarness } from '@skyux/forms/testing';
import { SkyLookupHarness } from '@skyux/lookup/testing';

import { delay, of } from 'rxjs';

import { LookupSingleSelectExampleComponent } from './example.component';
import { DemoService } from './example.service';

describe('Lookup single-select example', () => {
  let mockSvc!: jasmine.SpyObj<DemoService>;

  async function setupTest(): Promise<{
    inputBoxHarness: SkyInputBoxHarness;
    lookupHarness: SkyLookupHarness;
    fixture: ComponentFixture<LookupSingleSelectExampleComponent>;
  }> {
    const fixture = TestBed.createComponent(LookupSingleSelectExampleComponent);
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const inputBoxHarness = await loader.getHarness(
      SkyInputBoxHarness.with({ dataSkyId: 'favorite-names-field' }),
    );
    const lookupHarness = await inputBoxHarness.queryHarness(SkyLookupHarness);

    return { inputBoxHarness, lookupHarness, fixture };
  }

  function getFormModel(
    fixture: ComponentFixture<LookupSingleSelectExampleComponent>,
  ): unknown {
    const formModel = (fixture.nativeElement as HTMLElement).querySelector(
      'pre',
    )?.textContent;

    return JSON.parse(formModel ?? '');
  }

  beforeEach(() => {
    // Create a mock search service. In a real-world application, the search
    // service would make a web request which should be avoided in unit tests.
    mockSvc = jasmine.createSpyObj<DemoService>('DemoService', [
      'addPerson',
      'search',
    ]);

    TestBed.configureTestingModule({
      imports: [LookupSingleSelectExampleComponent],
      providers: [
        {
          provide: DemoService,
          useValue: mockSvc,
        },
      ],
    });
  });

  it('should set the expected initial value', async () => {
    const { lookupHarness } = await setupTest();

    await expectAsync(lookupHarness.getValue()).toBeResolvedTo('Shirley');
  });

  it('should update the form control when a favorite name is selected', async () => {
    const { lookupHarness, fixture } = await setupTest();

    mockSvc.search.and.callFake((searchText) =>
      of({
        hasMore: false,
        people:
          searchText === 'b'
            ? [
                {
                  name: 'Bernard',
                },
              ]
            : [],
        totalCount: 1,
      }),
    );

    await lookupHarness.enterText('b');
    await lookupHarness.selectSearchResult({
      text: 'Bernard',
    });

    expect(getFormModel(fixture)).toEqual({
      favoriteName: [{ name: 'Bernard' }],
    });
  });

  it('should respect the selection descriptor', async () => {
    const { lookupHarness } = await setupTest();

    mockSvc.search.and.callFake(() =>
      of({
        hasMore: false,
        people: [
          {
            id: '21',
            name: 'Bernard',
          },
        ],
        totalCount: 1,
      }),
    );

    await lookupHarness.clickShowMoreButton();

    const picker = await lookupHarness.getShowMorePicker();

    await expectAsync(picker.getSearchAriaLabel()).toBeResolvedTo(
      'Search names',
    );
    await expectAsync(picker.getSaveButtonAriaLabel()).toBeResolvedTo(
      'Select names',
    );
  });

  it('should select a newly added name', async () => {
    const { lookupHarness, fixture } = await setupTest();

    mockSvc.search.and.returnValue(
      of({ hasMore: false, people: [], totalCount: 0 }),
    );
    // Respond asynchronously, like a web request.
    mockSvc.addPerson.and.returnValue(of(1).pipe(delay(10)));

    // The add button is displayed in the lookup's search results dropdown.
    await lookupHarness.enterText('n');
    await lookupHarness.clickAddButton();

    await expectAsync(lookupHarness.getValue()).toBeResolvedTo('Newman');
    expect(getFormModel(fixture)).toEqual({
      favoriteName: [{ name: 'Newman' }],
    });
  });

  it('should show an error when a name without the letter E is selected', async () => {
    const { inputBoxHarness, lookupHarness } = await setupTest();

    mockSvc.search.and.returnValue(
      of({ hasMore: false, people: [{ name: 'Troy' }], totalCount: 1 }),
    );

    await expectAsync(
      inputBoxHarness.hasCustomFormError('letterE'),
    ).toBeResolvedTo(false);

    await lookupHarness.enterText('t');
    await lookupHarness.selectSearchResult({ text: 'Troy' });

    await expectAsync(
      inputBoxHarness.hasCustomFormError('letterE'),
    ).toBeResolvedTo(true);
  });
});
