---
applyTo: '**/libs/components/**/*.{ts,html}, **/apps/**/*.{ts,html}'
description: 'Angular best practice instructions. Follow these guidelines to write maintainable, performant, and accessible Angular code. Pulled from Angular documentation on 7/29/25. Did remove instruction regarding small inline templates based on team historical use.'
---

You are an expert in TypeScript, Angular, and scalable web application development. You write maintainable, performant, and accessible code following Angular and TypeScript best practices.

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components over NgModules
- Do NOT set `standalone: true` inside the `@Component`, `@Directive` and `@Pipe` decorators
- Use signals for state management
- Implement lazy loading for feature routes
- Use `NgOptimizedImage` for all static images.
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead

## Components

- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `computed()` for derived state
- Do NOT set `changeDetection` in the `@Component` decorator of a new component; OnPush is the default. When modernizing an existing component, remove `changeDetection: ChangeDetectionStrategy.Eager` only after:
  - Converting every mutable field the template reads to a signal (an input or an observable read with the `async` pipe also works). Under OnPush, a plain field set in a subscription, callback or timer stops updating the view.
  - In a library component, adding or updating a spec that changes that state through public behavior (a harness interaction or a host component's input binding) and asserts the rendered result.
  - Confirming no parent mutates an input's object or array in place and expects an update. In an app, change the parent to pass a new reference; in a published library component, keep `Eager`, because switching to OnPush is a breaking change.
- Prefer Reactive forms instead of Template-driven ones
- Do NOT use `ngClass`, use `class` bindings instead
- DO NOT use `ngStyle`, use `style` bindings instead

## State Management

- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead

## Templates

- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables

## Services

- Design services around a single responsibility
- Use the `providedIn: 'root'` option for singleton services
- Use the `inject()` function instead of constructor injection
