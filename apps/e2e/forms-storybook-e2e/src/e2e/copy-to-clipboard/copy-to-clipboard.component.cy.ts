import { E2eVariations } from '@skyux-sdk/e2e-schematics';

// The result popover renders in an overlay outside the story wrapper, so those
// snapshots capture the page. Keep the page narrow so they don't capture empty
// space; Cypress uses the same width so the popover is positioned for it.
const PAGE_WIDTH = 500;
const PAGE_HEIGHT = 400;

describe('copy-to-clipboard', () => {
  E2eVariations.forEachTheme((theme) => {
    describe(`in ${theme} theme`, () => {
      beforeEach(() =>
        cy
          .viewport(PAGE_WIDTH, PAGE_HEIGHT)
          .visit(
            `/iframe.html?globals=theme:${theme}&id=copy-to-clipboardcomponent--copy-to-clipboard`,
          ),
      );

      it('should render the component', () => {
        cy.skyReady('app-copy-to-clipboard')
          .get('#screenshot-wrapper')
          .should('be.visible')
          .screenshot(`copy-to-clipboard-${theme}`);
        cy.percySnapshot(`copy-to-clipboard-${theme}`, {
          scope: '#screenshot-wrapper',
          widths: [PAGE_WIDTH],
        });
      });

      it('should render the success message', () => {
        cy.window().then((win) =>
          cy.stub(win.navigator.clipboard, 'writeText').resolves(),
        );
        cy.skyReady('app-copy-to-clipboard')
          .get('[data-sky-id="copy-confirmation-code"] button')
          .click();
        cy.get('.sky-popover-container.sky-popover-visible').should(
          'be.visible',
        );
        // The success message closes itself after the auto-dismiss duration (6 seconds), so take the Percy
        // snapshot before the slower local screenshot.
        cy.percySnapshot(`copy-to-clipboard-success-${theme}`, {
          widths: [PAGE_WIDTH],
        });
        cy.screenshot(`copy-to-clipboard-success-${theme}`, {
          capture: 'viewport',
        });
      });

      it('should render the failure message', () => {
        cy.window().then((win) =>
          cy
            .stub(win.navigator.clipboard, 'writeText')
            .rejects(new Error('Denied')),
        );
        cy.skyReady('app-copy-to-clipboard')
          .get('[data-sky-id="copy-confirmation-code"] button')
          .click();
        cy.get('.sky-popover-container.sky-popover-visible').should(
          'be.visible',
        );
        cy.screenshot(`copy-to-clipboard-failure-${theme}`, {
          capture: 'viewport',
        });
        cy.percySnapshot(`copy-to-clipboard-failure-${theme}`, {
          widths: [PAGE_WIDTH],
        });
      });
    });
  });
});
