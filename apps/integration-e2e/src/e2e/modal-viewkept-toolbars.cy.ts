import { forEachThemeAndBrand } from '../support/themes';

describe('modal-viewkept-toolbars', () => {
  forEachThemeAndBrand((theme) => {
    describe(`in ${theme} theme`, () => {
      beforeEach(() => {
        cy.viewport('ipad-2', 'landscape');
        cy.visit('/#/integrations/modal-viewkeeper');
        cy.skyChooseTheme(theme);
      });

      it('verify viewkept toolbar in modal', () => {
        cy.skyReady('app-modal-viewkept-toolbars')
          .get('#modal-viewkept-toolbars-modal-trigger')
          .should('be.visible')
          .should('contain', 'Open modal')
          .click();
        cy.get('.sky-modal-header')
          .should('exist')
          .should('be.visible')
          .should('contain', 'Viewkeeper inside a Modal');
        cy.get('.sky-lookup-show-more-modal-toolbar')
          .should('exist')
          .should('be.visible');
        cy.get(
          '.sky-lookup-show-more-modal-toolbar sky-icon[iconName="search"]',
        )
          .should('exist')
          .should('be.visible');
        cy.get(
          '.sky-lookup-show-more-modal-toolbar sky-icon[iconName="search"] > sky-icon-svg',
        )
          .should('exist')
          .should('be.visible')
          .should('have.css', 'height');
        cy.get('.sky-lookup-show-more-modal-multiselect-toolbar')
          .should('exist')
          .should('be.visible');
        cy.get('sky-modal-content > p:first-of-type').should('be.visible');
        cy.get('.sky-modal-content').should('be.visible').scrollTo('bottom');
        cy.get('.sky-modal-content').then(($scrollContainer) => {
          // Cypress's visibility check ignores clipping by a scrolled
          // ancestor, so compare positions to confirm the paragraph
          // scrolled out of view.
          const scrollContainerTop =
            $scrollContainer[0].getBoundingClientRect().top;
          cy.get('sky-modal-content > p:first-of-type').should(($p) => {
            expect($p[0].getBoundingClientRect().bottom).to.be.at.most(
              scrollContainerTop,
            );
          });
        });
        cy.get('.sky-lookup-show-more-modal-toolbar').should('be.visible');
        cy.get('sky-modal-content > .sky-viewkeeper-fixed').should(
          'satisfy',
          (el: JQuery<HTMLElement>) =>
            el.first() && parseFloat(el.first().css('opacity')) > 0.9,
        );
        cy.get(
          '.sky-lookup-show-more-modal-toolbar sky-icon[iconName="search"] > sky-icon-svg',
        ).should(
          'satisfy',
          (el: JQuery<HTMLElement>) =>
            el.first() && parseFloat(el.first().css('opacity')) > 0.9,
        );
        cy.get('.sky-lookup-show-more-modal-multiselect-toolbar').should(
          'be.visible',
        );
        cy.get('sky-icon[iconName="search"]').should('be.visible');
        cy.skyVisualTest(`modal-viewkept-toolbars-${theme}`);
      });
    });
  });
});
