import { E2eVariations } from '@skyux-sdk/e2e-schematics';

import { JG_THEME, forEachThemeAndBrand } from '../support/themes';

/**
 * Waits until each height label shows the current height of its fields, so
 * the snapshot doesn't capture labels measured before brand styles loaded.
 */
function waitForHeightLabels(): void {
  cy.get('app-field-heights .height-measure').should(($labels) => {
    $labels.each((_i, label) => {
      const heights = Array.from(
        label.previousElementSibling?.querySelectorAll<HTMLElement>(
          'sky-input-box > div.sky-input-box',
        ) ?? [],
      ).map((input) => `${input.clientHeight}px`);

      expect(label.innerText).to.equal(heights.join(' '));
    });
  });
}

describe('field heights', () => {
  forEachThemeAndBrand((theme) => {
    describe(`in ${theme} theme`, () => {
      beforeEach(() => {
        cy.viewport(E2eVariations.DISPLAY_WIDTHS[0], 1200);
      });

      it('should match heights across different field types', () => {
        cy.visit('/#/integrations/field-heights').skyChooseTheme(theme);
        cy.skyReady('app-field-heights', ['#ready'])
          .get('app-field-heights .sky-input-box')
          .should('have.length.gte', 2)
          .then((els) => {
            const heights = new Set();

            els.each((_i, el) => {
              if (el.clientHeight > 0) {
                heights.add(el.clientHeight);
              }
            });

            console.log(`Heights: ${Array.from(heights).join(', ')}`);

            // JustGiving field heights don't match yet.
            if (theme !== JG_THEME) {
              expect(heights.size).to.equal(1);
            }
          });
        waitForHeightLabels();
        cy.skyVisualTest(`field-heights-${theme}`);
      });

      it('should have all form controls disabled when disabled param is true', () => {
        cy.visit('/#/integrations/field-heights?disabled=true').skyChooseTheme(
          theme,
        );
        cy.skyReady('app-field-heights', ['#ready']);

        cy.get('textarea').each((input) => {
          cy.wrap(input).should('be.disabled');
        });

        cy.get('input').each((input) => {
          cy.wrap(input).should('be.disabled');
        });

        waitForHeightLabels();
        cy.skyVisualTest(`field-heights-disabled-${theme}`);
      });
    });
  });
});
