import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { SkyInputBoxHarness } from '@skyux/forms/testing';
import { SkyCountryFieldHarness } from '@skyux/lookup/testing';

import { LookupCountryFieldBasicExampleComponent } from './example.component';

describe('Basic country field example', () => {
  async function setupTest(options: { dataSkyId: string }): Promise<{
    countryFieldHarness: SkyCountryFieldHarness;
    inputBoxHarness: SkyInputBoxHarness;
  }> {
    const fixture = TestBed.createComponent(
      LookupCountryFieldBasicExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const inputBoxHarness = await loader.getHarness(
      SkyInputBoxHarness.with({ dataSkyId: options.dataSkyId }),
    );

    const countryFieldHarness = await inputBoxHarness.queryHarness(
      SkyCountryFieldHarness,
    );

    fixture.detectChanges();
    await fixture.whenStable();

    return { countryFieldHarness, inputBoxHarness };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [LookupCountryFieldBasicExampleComponent],
    });
  });

  it('should set up country field input', async () => {
    const { countryFieldHarness } = await setupTest({
      dataSkyId: 'country-field',
    });

    const ctrl = await countryFieldHarness.getControl();

    await expectAsync(ctrl.getValue()).toBeResolvedTo('Australia');

    await ctrl.focus();
    await ctrl.setValue('ger');

    const searchResultsText = await countryFieldHarness.getSearchResultsText();

    expect(searchResultsText.length).toBe(4);

    await ctrl.clear();
    await ctrl.setValue('can');

    const searchResults = await countryFieldHarness.getSearchResults();
    await expectAsync(searchResults[1].getText()).toBeResolvedTo('Canada');

    await searchResults[1].select();

    await expectAsync(ctrl.getValue()).toBeResolvedTo('Canada');
  });

  it('should show an error when an unavailable country is selected', async () => {
    const { countryFieldHarness, inputBoxHarness } = await setupTest({
      dataSkyId: 'country-field',
    });

    const ctrl = await countryFieldHarness.getControl();

    await ctrl.focus();
    await ctrl.setValue('mex');
    await countryFieldHarness.selectSearchResult({ text: 'Mexico' });

    await expectAsync(
      inputBoxHarness.hasCustomFormError('invalidCountry'),
    ).toBeResolvedTo(true);
  });
});
