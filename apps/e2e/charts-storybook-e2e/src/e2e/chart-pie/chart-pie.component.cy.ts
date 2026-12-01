import { E2eVariations } from '@skyux-sdk/e2e-schematics';

describe('ChartPie', () => {
  E2eVariations.forEachTheme((theme) => {
    describe(`in ${theme} theme`, () => {
      for (const displayMode of ['pie', 'donut']) {
        describe(`as a ${displayMode}`, () => {
          beforeEach(() => {
            cy.visit(
              `/iframe.html?globals=theme:${theme}&id=chart-piecomponent--${displayMode}`,
            );
            cy.skyReady('app-chart-pie').end();
          });

          it(`should render ${displayMode} charts`, () => {
            cy.get('app-chart-pie').skyVisualTest(
              `chart-pie-${displayMode}-${theme}`,
              {
                overwrite: true,
                disableTimersAndAnimations: true,
                widths: E2eVariations.DISPLAY_WIDTHS,
              },
            );
          });

          // Hover and press are driven by pointer coordinates, which can miss
          // an arc, so only focus is captured; every state shares the ring's
          // slice-shaped outline.
          it('should render a focused slice', () => {
            cy.get(
              '.sky-chart-data-point[data-sky-chart-category="East"][data-sky-chart-series="Sales"]',
            ).focus();

            cy.get('app-chart-pie sky-chart')
              .first()
              .skyVisualTest(
                `chart-pie-${displayMode}-data-point-focus-${theme}`,
                { overwrite: true, disableTimersAndAnimations: true },
              );
          });
        });
      }
    });
  });
});
