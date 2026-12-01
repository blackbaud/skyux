import { E2eVariations } from '@skyux-sdk/e2e-schematics';

describe('copy-to-clipboard-button', () => {
  E2eVariations.forEachTheme((theme) => {
    describe(`in ${theme} theme`, () => {
      beforeEach(() =>
        cy.visit(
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
          widths: E2eVariations.DISPLAY_WIDTHS,
        });
      });

      it('should render the success message', () => {
        cy.window().then((win) =>
          cy.stub(win.navigator.clipboard, 'writeText').resolves(),
        );
        cy.skyReady('app-copy-to-clipboard-button')
          .get('[data-sky-id="copy-client-id"] button')
          .click();
        cy.get('.sky-popover-container.sky-popover-visible')
          .should('be.visible')
          .screenshot(`copy-to-clipboard-button-success-${theme}`);
        cy.percySnapshot(`copy-to-clipboard-button-success-${theme}`, {
          widths: E2eVariations.DISPLAY_WIDTHS,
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
        cy.get('.sky-popover-container.sky-popover-visible')
          .should('be.visible')
          .screenshot(`copy-to-clipboard-button-failure-${theme}`);
        cy.percySnapshot(`copy-to-clipboard-button-failure-${theme}`, {
          widths: E2eVariations.DISPLAY_WIDTHS,
        });
      });
    });
  });
});
