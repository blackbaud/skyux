import { E2eVariations } from '@skyux-sdk/e2e-schematics';

// The result popover renders in an overlay outside the story wrapper, so those
// snapshots capture the page. Keep the page narrow so they don't capture empty
// space; Cypress uses the same width so the popover is positioned for it.
const PAGE_WIDTH = 500;
const PAGE_HEIGHT = 300;

describe('copy-to-clipboard-button', () => {
  E2eVariations.forEachTheme((theme) => {
    describe(`in ${theme} theme`, () => {
      beforeEach(() =>
        cy
          .viewport(PAGE_WIDTH, PAGE_HEIGHT)
          .visit(
            `/iframe.html?globals=theme:${theme}&id=copy-to-clipboard-buttoncomponent--copy-to-clipboard-button`,
          ),
      );

      it('should render the component', () => {
        cy.skyReady('app-copy-to-clipboard-button')
          .get('#screenshot-wrapper')
          .should('be.visible')
          .screenshot(`copy-to-clipboard-button-${theme}`);
        cy.percySnapshot(`copy-to-clipboard-button-${theme}`, {
          scope: '#screenshot-wrapper',
          widths: [PAGE_WIDTH],
        });
      });

      it('should render the success message', () => {
        cy.window().then((win) =>
          cy.stub(win.navigator.clipboard, 'writeText').resolves(),
        );
        cy.skyReady('app-copy-to-clipboard-button');
        // The success message closes itself after 3 seconds. Freeze the clock
        // and advance it only far enough to open the message, so it stays open
        // for both captures.
        cy.clock();
        cy.get('[data-sky-id="copy-client-id"] button').click();
        cy.tick(500);
        cy.get('.sky-popover-container.sky-popover-visible').should(
          'be.visible',
        );
        cy.screenshot(`copy-to-clipboard-button-success-${theme}`, {
          capture: 'viewport',
        });
        cy.percySnapshot(`copy-to-clipboard-button-success-${theme}`, {
          widths: [PAGE_WIDTH],
        });
      });

      it('should render the failure message', () => {
        cy.window().then((win) =>
          cy
            .stub(win.navigator.clipboard, 'writeText')
            .rejects(new Error('Denied')),
        );
        cy.skyReady('app-copy-to-clipboard-button')
          .get('[data-sky-id="copy-client-id"] button')
          .click();
        cy.get('.sky-popover-container.sky-popover-visible').should(
          'be.visible',
        );
        cy.screenshot(`copy-to-clipboard-button-failure-${theme}`, {
          capture: 'viewport',
        });
        cy.percySnapshot(`copy-to-clipboard-button-failure-${theme}`, {
          widths: [PAGE_WIDTH],
        });
      });
    });
  });
});
