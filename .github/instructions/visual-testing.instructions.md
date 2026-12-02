---
applyTo: '**/apps/e2e/*-storybook/src/app/**/*.stories.ts'
description: 'SKY UX Copilot instructions for authoring Storybook visual-test stories for components in the e2e storybook apps.'
---

# SKY UX Copilot Instructions: Visual-Test Stories

## Overview

Visual tests are Storybook stories that live in the per-library e2e apps at
`apps/e2e/<library>-storybook/`. Each story renders a component in a known
state so Percy can capture a visual snapshot during CI. Prefer generating
stories with the `@skyux-sdk/e2e-schematics:story` generator and then editing
the output; do not hand-build the surrounding app wiring.

## File Structure and Naming

- **Storybook app**: `apps/e2e/<library>-storybook/` (tag `component-e2e`,
  prefix `app`). Created once per library by the
  `@skyux-sdk/e2e-schematics:component-e2e` generator.
- **Story location**: `apps/e2e/<library>-storybook/src/app/<name>/`
  containing the wrapper component (`<name>.component.ts/.html/.scss`) and the
  story (`<name>.component.stories.ts`).
- **Generate with**:
  `npx nx g @skyux-sdk/e2e-schematics:story <name> --project=<library>-storybook`

## Story Conventions

- The story's default export is a `Meta<T>` object with a stable `id`, a
  `title` of the form `Components/<DisplayName>`, and the wrapper `component`.
- Export one or more named stories typed `StoryObj<T>`, with `args` set to the
  wrapper component's inputs for that visual state.
- The wrapper component (`app-<name>`) is a thin standalone host that imports
  the real SKY UX component(s) and supplies demo data. Do not add an NgModule
  for it. Keep it minimal and focused on the visual state(s) under test.

This is the canonical shape produced by the generator (rename `Example` to your
component). Add a named story per distinct visual state; populate `args` with
the wrapper component's inputs:

```typescript
import type { Meta, StoryObj } from '@storybook/angular';

import { ExampleComponent } from './example.component';

export default {
  id: 'examplecomponent',
  title: 'Components/Example',
  component: ExampleComponent,
} as Meta<ExampleComponent>;
type Story = StoryObj<ExampleComponent>;

export const Example: Story = {};
Example.args = {};
```

## What to Capture

- Render the component in the meaningful visual states a reviewer needs to
  verify: default, key input permutations, and any state with distinct styling
  (selected, disabled, error, empty, loading). Add a separate named story or
  args permutation for each distinct visual state rather than cramming logic
  into one story.
- Do NOT add assertions or interaction logic here — visual tests capture
  rendered output; behavior is covered by component specs and harness specs.

## Verification

After adding or changing stories, build the storybook app to confirm it
compiles, then lint and format:

```bash
npx nx build <library>-storybook
npm run lint:affected
nx format --files=<changed-file-paths>
```
