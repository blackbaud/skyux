---
name: add-component-visual-tests
description: 'Workflow for adding Storybook visual-test stories for a @skyux/* component in this Nx monorepo, used for Percy visual regression snapshots. Use when asked to "add visual tests", "add a story", "create a storybook story", or set up Percy/visual coverage for a component. Covers the @skyux-sdk/e2e-schematics:story generator, the component-e2e generator when no storybook app exists yet, the wrapper component + .stories.ts conventions, and the build/lint/format gate. For unit tests use the add-component-unit-tests skill; for harnesses use the add-component-harness skill.'
argument-hint: '<library> <ComponentName> (e.g. avatar Avatar)'
---

# Add Visual Tests (Storybook stories) for a Component

Use this skill to add Storybook stories that drive Percy visual-regression
snapshots for a component in a published `@skyux/*` library. The file-level
conventions live in
[visual-testing.instructions.md](../../instructions/visual-testing.instructions.md)
(it auto-applies to `**/apps/e2e/*-storybook/src/app/**/*.stories.ts`) — read
it before writing code rather than guessing.

Read [AGENTS.md](../../../AGENTS.md) first if you are not already familiar with
the monorepo's conventions (Nx tasks, the e2e/storybook app layout, and
Conventional Commits).

## When to Use

- A component needs visual-regression coverage (a new story), or an existing
  story needs to cover a new visual state.

Do NOT use this skill for:

- **Unit tests** — use
  [add-component-unit-tests](../add-component-unit-tests/SKILL.md).
- **Test harnesses** — use
  [add-component-harness](../add-component-harness/SKILL.md).
- Creating a brand-new library — use
  [add-skyux-library](../add-skyux-library/SKILL.md), which creates the
  storybook app via the `component-e2e` generator.

## Procedure

Work top to bottom. Mirror an existing sibling story in the same storybook app
(or the closest analog) for demo data and scenario style, but take the file
shape from the generator and
[visual-testing.instructions.md](../../instructions/visual-testing.instructions.md).
Many existing stories still use an NgModule wrapper, a `moduleMetadata`
decorator, and a `render: (args) => ({ props: args })` function; do not copy
those into new stories.

1. **Confirm the storybook app exists.** Look for
   `apps/e2e/<library>-storybook/`. If it does not exist, create it first:

   ```bash
   npx nx g @skyux-sdk/e2e-schematics:component-e2e <library>
   ```

   This creates `apps/e2e/<library>-storybook` (tag `component-e2e`) and
   `apps/e2e/<library>-storybook-e2e`. The generator already emits the SKY-standard `eslint.config.js` for both apps
   and the `eslint-disable` comment in `.storybook/manager.ts`, so no eslint
   reconciliation is needed. You only need to revert the unrelated churn it
   makes: it re-orders `tags` in many other `project.json` files and edits
   `.prettierignore`. Keep only the two new `<library>-storybook*` projects.

2. **Generate the story scaffold.** Run the `story` generator, which creates
   the standalone wrapper component and the `*.stories.ts` file under
   `apps/e2e/<library>-storybook/src/app/<name>/`:

   ```bash
   npx nx g @skyux-sdk/e2e-schematics:story <ComponentName> --project=<library>-storybook
   ```

3. **Fill in the wrapper and stories.** Edit the generated wrapper component
   (`app-<name>`) to import the real SKY UX component(s) and supply demo data,
   then author the named stories per
   [visual-testing.instructions.md](../../instructions/visual-testing.instructions.md).
   Add a distinct story or args permutation for each meaningful visual state
   (default, key inputs, selected/disabled/error/empty/loading) the snapshot
   should capture. Do not add assertions or interaction logic.

4. **Capture snapshots.** The `story` generator also creates a Cypress spec at
   `apps/e2e/<library>-storybook-e2e/src/e2e/<name>/<name>.component.cy.ts`
   that visits the story in each theme (`E2eVariations.forEachTheme`) and
   captures it with a named `.screenshot()` paired with `cy.percySnapshot`.
   This is the default: add a visit and capture per named story you added, and
   keep the `.screenshot()` call, which is used during local development. Give
   each story's captures their own name, such as `<name>-<story>-${theme}`;
   Percy keeps only the first snapshot with a given name.

   ```typescript
   import { E2eVariations } from '@skyux-sdk/e2e-schematics';

   describe('<Name>', () => {
     E2eVariations.forEachTheme((theme) => {
       describe(`in ${theme} theme`, () => {
         beforeEach(() =>
           cy.visit(
             `/iframe.html?globals=theme:${theme}&id=<storyId>--<story>`,
           ),
         );

         it('should render the component', () => {
           cy.get('app-<name>')
             .should('exist')
             .should('be.visible')
             .screenshot(`<name>-<story>-${theme}`);
           cy.percySnapshot(`<name>-<story>-${theme}`, {
             widths: E2eVariations.DISPLAY_WIDTHS,
           });
         });
       });
     });
   });
   ```

   Whichever capture you use:
   - **Animated or late-settling content** (e.g. charts) — the wrapper can be
     visible before the content inside it has rendered. Call
     `cy.skyReady('app-<name>', [], ['<content-selector>'])` before capturing,
     passing a content-specific selector as the third argument
     (`additionalVisibleEls`) so the capture waits for it to be visible.
   - **Portaled overlays** — a component that renders outside the wrapper
     (such as a modal `sky-modal`, flyout, or dropdown) is missed by a
     wrapper-scoped capture. Assert the overlay is visible, then capture the
     viewport: `cy.screenshot(name, { capture: 'viewport' })` alongside
     `cy.percySnapshot`, or `cy.skyVisualTest(name, { capture: 'viewport' })`.

   Only when a Percy DOM snapshot does not render the component correctly (for
   example canvas content, virtualized grids, or focus states), use
   `skyVisualTest` (from `@skyux-sdk/cypress-commands`, already loaded by the
   e2e app) instead. It sends screenshots to Percy only when the e2e app's
   `cypress.config.ts` registers `sendCypressScreenshotsToPercy` in
   `setupNodeEvents`; newly generated apps already do, but check an existing
   app and add it if missing. Its `disableTimersAndAnimations: true` option
   stops animations but does not replace the `cy.skyReady` wait above.

   ```typescript
   import { E2eVariations } from '@skyux-sdk/e2e-schematics';

   describe('<Name>', () => {
     E2eVariations.forEachTheme((theme) => {
       describe(`in ${theme} theme`, () => {
         it('should render', () => {
           cy.visit(
             `/iframe.html?globals=theme:${theme}&id=<storyId>--<story>`,
           );
           cy.skyReady('app-<name>', [], ['<content-selector>']);
           cy.get('app-<name>').skyVisualTest(`<name>-<story>-${theme}`, {
             overwrite: true,
             disableTimersAndAnimations: true,
           });
         });
       });
     });
   });
   ```

5. **Verify.** Build the storybook app to confirm it compiles, then lint and
   format:

   ```bash
   npx nx build <library>-storybook
   npm run lint:affected
   nx format --files=<changed-file-paths>
   ```

6. **Commit.** Use a Conventional Commit with the `components/<library>` scope
   per
   [commit-message.instructions.md](../../instructions/commit-message.instructions.md).

## Definition of Done

- A standalone wrapper component and a `*.stories.ts` exist under
  `apps/e2e/<library>-storybook/src/app/<name>/`, with no NgModule.
- The story's `Meta` has a stable `id`, a `Components/<DisplayName>` title, and
  the wrapper `component`, with no `moduleMetadata` decorator; each meaningful
  visual state is captured as a `StoryObj` named story or args permutation,
  with no assertion/interaction logic.
- The Cypress spec captures each named story in every theme
  (`forEachTheme`), with `.screenshot()` + `cy.percySnapshot()` unless a
  DOM snapshot cannot render the component, and portaled overlays such as a modal (`sky-modal`) are
  captured at the viewport rather than scoped to the wrapper.
- Each named story's captures have their own name, and specs for late-settling
  content wait for a content-specific element to be visible before capture.
- Any spec using `skyVisualTest` runs in an e2e app whose `cypress.config.ts`
  registers `sendCypressScreenshotsToPercy`.
- `npx nx build <library>-storybook` compiles, lint is clean, and changed
  files are formatted.
