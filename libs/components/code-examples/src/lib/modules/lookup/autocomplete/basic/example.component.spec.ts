import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { SkyAutocompleteHarness } from '@skyux/lookup/testing';

import { LookupAutocompleteBasicExampleComponent } from './example.component';

describe('Basic autocomplete example', () => {
  async function setupTest(options: {
    dataSkyId: string;
  }): Promise<{ harness: SkyAutocompleteHarness }> {
    const fixture = TestBed.createComponent(
      LookupAutocompleteBasicExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const harness = await loader.getHarness(
      SkyAutocompleteHarness.with({ dataSkyId: options.dataSkyId }),
    );

    fixture.detectChanges();
    await fixture.whenStable();

    return { harness };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [LookupAutocompleteBasicExampleComponent],
    });
  });

  it('should set up favorite color autocomplete input', async () => {
    const { harness } = await setupTest({
      dataSkyId: 'favorite-color',
    });

    const ctrl = await harness.getControl();

    await ctrl.focus();
    await ctrl.setValue('b');

    const searchResultsText = await harness.getSearchResultsText();

    expect(searchResultsText.length).toBe(3);

    await ctrl.clear();
    await ctrl.setValue('blu');

    const searchResults = await harness.getSearchResults();
    await expectAsync(searchResults[0].getDescriptorValue()).toBeResolvedTo(
      'Blue',
    );

    await expectAsync(searchResults[0].getText()).toBeResolvedTo('Blue');

    await searchResults[0].select();

    await expectAsync(ctrl.getValue()).toBeResolvedTo('Blue');
  });
});
