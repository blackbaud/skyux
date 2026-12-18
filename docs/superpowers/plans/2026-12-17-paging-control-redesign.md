# Paging Control Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the long page-link row with compact pagination and inline jump-to-page controls while preserving existing `<sky-paging>` consumers and making maxPages limit the control's width.

**Architecture:** Keep `SkyPagingComponent` and its public contract, changing only its internal page-range rendering, inline input interaction, and styles. Always show the first and last pages when space allows, with ellipses for omitted ranges; page numbers and ellipses both count toward `maxPages`. Add localized strings, focused component coverage, and update the existing basic paging documentation example to show a large page range.

> **Revision (2026-12-18):** The user replaced the consecutive-window contract with the first/last-page layout above as the default behavior. Task steps below that describe preserving the old window are superseded.

**Tech Stack:** Angular, TypeScript, SCSS, RxJS, Karma/Jasmine, Angular CDK component harnesses.

**Spec:** `docs\superpowers\specs\2026-12-17-paging-control-design.md`

## Screenshots

![Nine paging layouts, including page 10 of 25 with maxPages set to 10](./paging-screenshots/paging-layout-preview.png)

![Jump to page input open on page 10 of 25](./paging-screenshots/paging-jump-open-preview.png)

![Validation error for a page number outside the range 1 to 25](./paging-screenshots/paging-jump-invalid-preview.png)

## Global Constraints

- Keep the existing `<sky-paging>` selector, inputs, outputs, and projected content behavior so existing SPA templates continue to work.
- Keep the existing `<` and `>` previous/next chevron buttons. `maxPages` caps the control's width: page numbers and ellipses both count toward it. For `maxPages` of 5 or more, the first and last pages and two ellipses take four slots and the rest show pages around the current page. Below 5, the current page takes priority, then the first and last pages, and ellipses fill only the slots that remain.
- Make each ellipsis a button that opens an inline number input prompted “Page”. Accept only an integer from 1 through the last page, then navigate through the existing page-change behavior.
- Preserve the current behavior of hiding the navigation when there is one or fewer pages.
- Apply SKY UX styling and accessibility conventions rather than copying the reference site's visual styling.
- Do not add a separate paging component, an opt-in visual mode, or new public inputs/outputs.
- Do not add a user-facing page-size selector. `pageSize` is an existing input supplied by the host; preserve its behavior.
- Do not change data loading, focus management for `<sky-paging-content>`, or the existing `currentPageChange` and `contentChange` contracts.
- Preserve the existing public API and host-SPA bindings. `maxPages` keeps its name and default (5) but now limits width rather than consecutive pages; tests that assumed consecutive pages are updated.
- The inline page input must reject values outside `1..pageCount` and must route valid navigation through the existing page-change behavior.
- Update the paging documentation to describe the new behavior if the existing public contract is preserved.

## References

- User-provided AI Overview summary: “Numbered Pagination with Ellipses,” `← 1 … 4 5 6 … 20 →`, and its description of DesignRush example 7 (GitHub).
- DesignRush article supplied by the user: https://www.designrush.com/best-designs/websites/trends/pagination-examples. Its GitHub example 7 mentions compact numbered links, First/Last controls, and total item/page counts.
- BrightSpot.com paging example, user-provided screenshot: `68febacf-0d98-43f4-864c-7be529eedabc-PagingControlBrightSpot.png`, showing `< 1 ... 4 5 6 ... 63 >`.

## Review Focus

- **Short result sets:** when all pages fit in `maxPages`, show all page numbers without ellipses; test the existing three-page fixture.
- **Boundary positions:** for 63 pages and `maxPages=5`, preserve the old window: pages 3–7 at page 5, pages 1–5 at page 1, and pages 59–63 at page 63.
- **Low `maxPages` values:** preserve the configured count even when `maxPages` is 1 or 2; verify the legacy fixture remains unchanged.
- **Invalid jump values:** empty, fractional, zero, and greater-than-`pageCount` values must not change the page or emit page-change events.
- **Single-page and empty results:** keep the navigation hidden for zero or one page.
- **Content loading:** a valid jump with `<sky-paging-content>` must preserve existing `contentChange`, loading, and focus behavior.

---

### Task 1: Implement compact paging and inline page entry

**Files:**

- Modify: `libs\components\lists\src\lib\modules\paging\paging.component.ts`
- Modify: `libs\components\lists\src\lib\modules\paging\paging.component.html`
- Modify: `libs\components\lists\src\lib\modules\paging\paging.component.scss`
- Modify: `libs\components\lists\src\lib\modules\paging\paging.component.spec.ts`
- Modify: `libs\components\lists\src\lib\modules\paging\fixtures\paging-with-content.component.fixture.ts`
- Modify: `libs\components\lists\src\assets\locales\resources_en_US.json`
- Modify: `libs\components\lists\src\assets\locales\resources_fr_CA.json`
- Modify: `libs\components\lists\src\assets\locales\resources_es.json`

**Interfaces:**

- Consumes: Existing `currentPage`, `itemCount`, `pageSize`, `maxPages`, `pagingLabel`, `currentPageChange`, `contentChange`, and `<sky-paging-content>` behavior.
- Produces: The existing consecutive page-number range, ellipsis buttons for omitted ranges, and an inline integer input constrained to `1..pageCount`. No new public component inputs or outputs.

- [ ] **Step 1: Add failing page-range tests**

  In `paging.component.spec.ts`, set `itemCount=630`, `pageSize=10`, and `maxPages=5`. Assert page 5 renders `[3, 4, 5, 6, 7]` with leading and trailing ellipsis buttons; page 1 renders `[1, 2, 3, 4, 5]` with a trailing ellipsis; and page 63 renders `[59, 60, 61, 62, 63]` with a leading ellipsis. Also assert all page numbers render without ellipses when the count fits `maxPages`, and the navigation remains hidden for zero and one page. For `itemCount=12`, `pageSize=3`, `currentPage=2`, and `maxPages=2`, assert the existing links `[1, 2]` remain the only numbered links and the omitted range has an ellipsis.

- [ ] **Step 2: Run the focused component spec and verify the new assertions fail**

  Run: `npx nx test lists --configuration=ci --include=libs\components\lists\src\lib\modules\paging\paging.component.spec.ts`
  Expected: FAIL on the new range and ellipsis assertions; existing paging tests continue to execute.

- [ ] **Step 3: Run the unchanged legacy fixture as a compatibility check**

  Keep the existing `maxPages=2` assertion unchanged; it verifies that the page count remains capped by the public input.

- [ ] **Step 4: Run the component and legacy fixture specs and verify the new assertions fail**

  Run: `npx nx test lists --configuration=ci --include=libs\components\lists\src\lib\modules\paging\paging.component.spec.ts`
  Expected: FAIL on the new range assertions.

  Run: `npx nx test lists-testing --configuration=ci --include=libs\components\lists\testing\src\legacy\paging\paging-fixture.spec.ts`
  Expected: FAIL because the current implementation renders three links when `maxPages=2`.

- [ ] **Step 5: Add failing inline-input interaction tests**

  Assert that clicking either ellipsis opens an inline number input labelled “Page” and that each ellipsis has an accessible name. Assert Enter submits a valid integer through `setPage` and emits the existing `currentPageChange` event, while Escape cancels without changing the page or bubbling its keyup to document listeners. Assert empty, fractional, zero, and `pageCount + 1` values do not change the page or emit the event. Assert the input label floats beside the buttons with nonzero default-theme spacing. Run the accessibility matcher with the input open. Set the projected-content fixture to 12 pages and assert a valid jump preserves the existing `contentChange`, loading, and focus behavior.

- [ ] **Step 6: Run the focused component spec and verify the new interaction assertions fail**

  Run: `npx nx test lists --configuration=ci --include=libs\components\lists\src\lib\modules\paging\paging.component.spec.ts`
  Expected: FAIL on the new input interaction assertions.

- [ ] **Step 7: Implement the preserved page window and jump-to-page behavior**

  Restore the original centered `maxPages` page-window calculation exactly. Render an ellipsis before or after the window when pages are omitted. Replace a clicked ellipsis with the inline `Page` input; only valid integers from 1 through `pageCount` may call `setPage`. Cancel on Escape keyup and stop propagation so enclosing modal handlers do not receive it. Add the page-input label float and default-theme spacing overrides. Keep arrows, page-selection behavior, loading, and focus handling on their existing paths.

- [ ] **Step 8: Add localized labels and SKY UX styles**

  Add `skyux_paging_jump_to_page` (“Jump to page” / “Aller à la page” / “Ir a la página”) and `skyux_paging_page_input_label` (“Page” / “Page” / “Página”) to `resources_en_US.json`, `resources_fr_CA.json`, and `resources_es.json`, respectively. Use the first string as the ellipsis button's accessible name and the second as the inline input's visible and accessible label. Style the input and ellipsis controls with the existing SKY UX button, border, spacing, focus, and theme-token conventions; keep the existing previous/next chevrons.

- [ ] **Step 9: Run the focused component spec and verify all paging assertions pass**

  Run: `npx nx test lists --configuration=ci --include=libs\components\lists\src\lib\modules\paging\paging.component.spec.ts`
  Expected: PASS, including the existing page-change, loading, focus, and accessibility assertions.

  Run: `npx nx test lists-testing --configuration=ci --include=libs\components\lists\testing\src\legacy\paging\paging-fixture.spec.ts`
  Expected: PASS with the existing two numbered links when `maxPages=2`.

  Run: `npx nx test list-builder --configuration=ci`
  Expected: PASS with its paging test navigating through visible controls.

### Task 2: Document the new pagination pattern

**Files:**

- Modify: `libs\components\code-examples\src\lib\modules\lists\paging\basic\example.component.ts`
- Modify: `libs\components\code-examples\src\lib\modules\lists\paging\basic\example.component.html`
- Create: `libs\components\code-examples\src\lib\modules\lists\paging\basic\example.component.spec.ts`
- Modify: `libs\components\lists\documentation.json`

**Interfaces:**

- Consumes: The unchanged public `<sky-paging>` API and `SkyPagingHarness`.
- Produces: A basic paging example with 63 pages and page 5 selected, plus documentation identifying the ellipsis jump interaction.

- [ ] **Step 1: Update the basic example to show the large-range state**

  Set `currentPage` to 5 and configure the example with `itemCount=630`, `pageSize=10`, and `maxPages=5`. Keep the existing example component/class names and selector.

- [ ] **Step 2: Add a consumer-focused example spec**

  Create `example.component.spec.ts` using `TestbedHarnessEnvironment` and `SkyPagingHarness`, following `paging\with-content\example.component.spec.ts`. Assert the example starts on page 5, then click visible page 6 and assert the current page becomes 6.

- [ ] **Step 3: Run the focused code-example spec**

  Run: `npx nx test code-examples --configuration=ci --include=libs\components\code-examples\src\lib\modules\lists\paging\basic\example.component.spec.ts`
  Expected: PASS.

- [ ] **Step 4: Update the paging documentation summary**

  In `libs\components\lists\documentation.json`, describe the paging component as providing compact numbered navigation with ellipsis-based direct page entry, while retaining the existing docs IDs and examples.

- [ ] **Step 5: Run lint and format checks**

  Run: `npx nx lint lists && npx nx lint lists-testing && npx nx lint code-examples`
  Expected: All three lint targets pass.

  Run: `npx nx format --files=libs\components\lists\src\lib\modules\paging\paging.component.ts,libs\components\lists\src\lib\modules\paging\paging.component.html,libs\components\lists\src\lib\modules\paging\paging.component.scss,libs\components\lists\src\lib\modules\paging\paging.component.spec.ts,libs\components\lists\src\lib\modules\paging\fixtures\paging-with-content.component.fixture.ts,libs\components\lists\testing\src\legacy\paging\paging-fixture.spec.ts,libs\components\lists\src\assets\locales\resources_en_US.json,libs\components\lists\src\assets\locales\resources_fr_CA.json,libs\components\lists\src\assets\locales\resources_es.json,libs\components\lists\documentation.json,libs\components\code-examples\src\lib\modules\lists\paging\basic\example.component.ts,libs\components\code-examples\src\lib\modules\lists\paging\basic\example.component.html,libs\components\code-examples\src\lib\modules\lists\paging\basic\example.component.spec.ts`
  Expected: Formatting completes without unrelated files changing.

## Final verification

- [ ] Run `npx nx test lists --configuration=ci`.
- [ ] Run `npx nx test lists-testing --configuration=ci`.
- [ ] Run `npx nx test code-examples --configuration=ci`.
- [ ] Run `npx nx lint lists`, `npx nx lint lists-testing`, and `npx nx lint code-examples`.
- [ ] Run `npm run test:affected` and `npm run lint:affected`.
- [ ] Run `npx nx format --files=<all changed paths>`.
- [ ] Confirm the diff contains no SPA consumer edits and no new public inputs, outputs, dependencies, or components.
- [ ] If any consumer changes prove necessary, stop and request approval before making them.
