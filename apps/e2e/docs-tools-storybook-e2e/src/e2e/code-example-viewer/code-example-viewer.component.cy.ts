import { E2eVariations } from '@skyux-sdk/e2e-schematics';

describe('Code Example Viewer', () => {
  E2eVariations.forEachTheme((theme) => {
    describe(`in ${theme} theme`, () => {
      beforeEach(() =>
        cy.visit(
          `/iframe.html?globals=theme:${theme}&id=code-example-viewercomponent--code-example-viewer`,
        ),
      );

      it('should render the component with its code shown', () => {
        cy.skyReady('app-code-example-viewer');
        // The code is hidden until the toggle button is clicked.
        cy.get('[data-sky-id="toggle-code-visibility-btn"]').click();
        cy.get('#screenshot-wrapper sky-code-block')
          .should('exist')
          .should('be.visible');
        cy.get('#screenshot-wrapper')
          .should('exist')
          .should('be.visible')
          .screenshot(`code-example-viewer-${theme}`);
        cy.percySnapshot(`code-example-viewer-${theme}`, {
          scope: '#screenshot-wrapper',
          widths: E2eVariations.DISPLAY_WIDTHS,
        });
      });
    });
  });
});
