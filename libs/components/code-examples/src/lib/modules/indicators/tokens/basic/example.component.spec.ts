import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkyTokensHarness } from '@skyux/indicators/testing';

import { IndicatorsTokensBasicExampleComponent } from './example.component';

describe('Tokens basic example', () => {
  async function setupTest(): Promise<{
    tokensHarness: SkyTokensHarness;
    fixture: ComponentFixture<IndicatorsTokensBasicExampleComponent>;
  }> {
    const fixture = TestBed.createComponent(
      IndicatorsTokensBasicExampleComponent,
    );
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const tokensHarness = await loader.getHarness(
      SkyTokensHarness.with({ dataSkyId: 'color-tokens' }),
    );

    return { tokensHarness, fixture };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [IndicatorsTokensBasicExampleComponent],
    });
  });

  it('should display the expected initial tokens', async () => {
    const { tokensHarness } = await setupTest();

    await expectAsync(tokensHarness.getTokensText()).toBeResolvedTo([
      'Red',
      'Black',
      'Blue',
      'Brown',
      'Green',
      'Orange',
      'Pink',
      'Purple',
      'Turquoise',
      'White',
      'Yellow',
    ]);
  });

  it('should remove a token when the user dismisses it', async () => {
    const { tokensHarness } = await setupTest();

    await tokensHarness.dismissTokens({
      text: 'Blue',
    });

    const tokensText = await tokensHarness.getTokensText();

    expect(tokensText).not.toContain('Blue');
    expect(tokensText.length).toBe(10);
  });
});
