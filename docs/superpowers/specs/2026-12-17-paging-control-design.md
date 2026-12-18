# Paging control redesign

## Intent

Replace the current row of consecutive page numbers with compact numbered
pagination that makes large result sets easier to navigate, while avoiding
changes to SPAs that already use `<sky-paging>`.

## Goals

- Keep the existing `<sky-paging>` selector, inputs, outputs, and projected
  content behavior so existing SPA templates continue to work.
- Keep the previous/next chevron buttons. Always show the first and last page
  numbers when space allows, with ellipses for omitted ranges. `maxPages` caps
  the width of the control: page numbers and ellipses both count toward it.
  For `maxPages` of 5 or more, the first and last pages and two ellipses take
  four slots and the rest show pages around the current page. Below 5, the
  current page takes priority, then the first and last pages, and ellipses fill
  only the slots that remain.
- Make each ellipsis a button that opens an inline number input prompted
  “Page”. Accept only an integer from 1 through the last page, then navigate
  through the existing page-change behavior.
- Preserve the current behavior of hiding the navigation when there is one or
  fewer pages.
- Apply SKY UX styling and accessibility conventions rather than copying the
  reference site's visual styling.
- Update the paging documentation to describe the new behavior if the existing
  public contract is preserved.

## Non-goals

- Do not add a separate paging component, an opt-in visual mode, or new public
  inputs/outputs.
- Do not add a user-facing page-size selector. `pageSize` is an existing input
  supplied by the host; preserve its behavior.
- Do not change data loading, focus management for `<sky-paging-content>`, or
  the existing `currentPageChange` and `contentChange` contracts.

## Constraints

- Preserve the existing public API and host-SPA bindings. The `maxPages` input
  keeps its name and default (5), but now limits the control's width instead
  of the number of consecutive pages. This intentionally changes the rendered
  page numbers; consumer tests that click a page that is no longer shown must
  use another visible page, the previous/next buttons, or the page input.
- The current navigation is hidden for a single-page result. Keep that actual
  behavior.
- Examples: 10 pages, page 7, `maxPages` 6 shows `1 … 7 8 … 10`; 63 pages,
  page 63, `maxPages` 5 shows `1 … 61 62 63`; 20 pages, page 10, `maxPages` 5
  shows `1 … 10 … 20`; `maxPages` 3 shows `1 10 20`.
- The inline page input must reject values outside `1..pageCount` and must
  route valid navigation through the existing page-change behavior.

## Approaches

1. **Redesign `SkyPaging` in place (selected).** Preserve its public contract
   and update its internal page-range rendering and inline jump interaction.
   This meets the replacement goal without requiring SPA template changes.
2. **Add an opt-in mode.** Retains the old presentation, but requires host apps
   to opt in and adds configuration that is not otherwise needed.
3. **Add a separate component.** Isolates the new presentation, but requires
   host-app migration and duplicates a paging control.

The in-place redesign is selected because the existing API already supplies
the current page, total item count, page size, and page-change events needed
for the requested interaction.

## Builder decisions

- Keep `currentPage`, `itemCount`, `pageSize`, `maxPages`, `pagingLabel`,
  `currentPageChange`, `contentChange`, and `<sky-paging-content>` semantics,
  except that `maxPages` now limits the control's width as described above.
- Keep the existing loading and focus behavior; only the navigation's internal
  rendering and page-entry interaction change.
- Use a SKY UX styled, keyboard-accessible number input. Invalid or out-of-range
  values must not change the page. Enter/cancel and focus behavior should follow
  existing SKY UX interaction patterns without adding public API.
- Update focused paging tests and the `@skyux/lists` paging documentation.

## References

- User-provided AI Overview summary: “Numbered Pagination with Ellipses,”
  `← 1 … 4 5 6 … 20 →`, including the provided description of DesignRush
  example 7 (GitHub).
- DesignRush article supplied by the user:
  https://www.designrush.com/best-designs/websites/trends/pagination-examples
  (its GitHub example 7 describes compact numbered links, First/Last controls,
  and total item/page counts).
- BrightSpot.com paging example, user-provided screenshot:
  `68febacf-0d98-43f4-864c-7be529eedabc-PagingControlBrightSpot.png`.
  The screenshot shows `< 1 ... 4 5 6 ... 63 >`.
