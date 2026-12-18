import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';

import { BehaviorSubject } from 'rxjs';

import { SkyPagingContentChangeArgs } from './types/paging-content-change-args';

@Component({
  selector: 'sky-paging',
  templateUrl: './paging.component.html',
  styleUrls: ['./paging.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class SkyPagingComponent implements OnChanges {
  /**
   * The page number of the current page. Page numbers start at 1 and increment.
   */
  @Input()
  public currentPage = 1;

  /**
   * The total number of items across all pages.
   */
  @Input()
  public itemCount = 0;

  /**
   * The maximum number of page numbers and ellipsis controls to display in the
   * pagination control, which limits its width. The first and last page
   * numbers are displayed when space allows. When this is less than 5, the
   * current page takes priority, then the first and last pages.
   */
  @Input()
  public maxPages = 5;

  /**
   * The number of items to display per page.
   */
  @Input()
  public pageSize = 10;

  /**
   * The label for the pagination control when an application includes
   * multiple paging components on the same page. The label should be unique and descriptive
   * to help users of assistive technology differentiate pagination controls
   * and understand what each one does.
   * @default "Pagination"
   */
  @Input()
  public pagingLabel: string | undefined;

  /**
   * Fires when the current page changes and emits the new current page.
   */
  @Output()
  public currentPageChange = new EventEmitter<number>();

  /**
   * Fires when the current page changes and emits the new current page with a function
   * to call when loading the new page completes. Handling this event will display the
   * wait component until the callback function is called, and focus will move to the top
   * of the list for keyboard navigation if the list contents are placed inside the
   * sky-paging-content element.
   */
  @Output()
  public contentChange = new EventEmitter<SkyPagingContentChangeArgs>();

  @ViewChild('contentWrapper', { read: ElementRef })
  public contentWrapper: ElementRef | undefined;

  @ViewChild('pageInput')
  public set pageInput(input: ElementRef<HTMLInputElement> | undefined) {
    input?.nativeElement.focus();
  }

  public displayedPages: number[] = [];

  public pageCount = 0;

  protected activeEllipsisIndex: number | undefined;

  protected pageInputInvalid = false;

  #ellipsisIndexes: number[] = [];

  protected isLoading = new BehaviorSubject(false);

  public ngOnChanges(changes: SimpleChanges): void {
    this.setPage(this.currentPage, changes['currentPage']?.isFirstChange());
  }

  public setPage(pageNumber: number, forceContentChange?: boolean): void {
    this.activeEllipsisIndex = undefined;
    this.pageInputInvalid = false;

    const previousPage = this.currentPage;

    this.#setPageCount();

    if (pageNumber < 1 || this.pageCount < 1) {
      this.currentPage = 1;
    } else if (pageNumber > this.pageCount) {
      this.currentPage = this.pageCount;
    } else {
      this.currentPage = pageNumber;
    }

    this.#setDisplayedPages();

    let doContentChange = forceContentChange;

    if (previousPage !== this.currentPage) {
      this.currentPageChange.emit(this.currentPage);
      doContentChange = true;
    }

    if (doContentChange && this.contentChange.observed) {
      this.#moveFocusToTop();
      this.isLoading.next(true);

      this.contentChange.emit({
        currentPage: this.currentPage,
        loadingComplete: () => this.isLoading.next(false),
      });
    }
  }

  public nextPage(): void {
    this.setPage(this.currentPage + 1);
  }

  public previousPage(): void {
    this.setPage(this.currentPage - 1);
  }

  public get isPreviousButtonDisabled(): boolean {
    return this.currentPage === 1;
  }

  public get isNextButtonDisabled(): boolean {
    return this.currentPage === this.pageCount;
  }

  protected hasEllipsisBefore(pageIndex: number): boolean {
    return this.#ellipsisIndexes.includes(pageIndex);
  }

  protected openPageInput(pageIndex: number): void {
    this.activeEllipsisIndex = pageIndex;
    this.pageInputInvalid = false;
  }

  protected onPageInputChange(input: HTMLInputElement): void {
    if (input.validity.valid) {
      this.pageInputInvalid = false;
    }
  }

  protected submitPageInput(event: Event, input: HTMLInputElement): void {
    event.preventDefault();
    if (!input.validity.valid) {
      this.pageInputInvalid = true;
      return;
    }
    this.setPage(input.valueAsNumber);
  }

  protected cancelPageInput(event: Event, button: HTMLButtonElement): void {
    event.preventDefault();
    event.stopPropagation();
    this.activeEllipsisIndex = undefined;
    this.pageInputInvalid = false;
    button.focus();
  }

  #getDisplayedPageNumbers(): number[] {
    const { currentPage, maxPages, pageCount } = this;

    if (pageCount <= maxPages) {
      return this.#getPageRange(1, pageCount);
    }

    if (maxPages < 5) {
      return [...new Set([currentPage, 1, pageCount])]
        .slice(0, maxPages)
        .sort((a, b) => a - b);
    }

    // Two slots go to the first and last pages, and two to ellipses.
    const windowSize = maxPages - 4;
    const windowStart = currentPage - Math.floor((windowSize - 1) / 2);
    const windowEnd = windowStart + windowSize - 1;

    if (windowStart < 3) {
      return [...this.#getPageRange(1, maxPages - 2), pageCount];
    }

    if (windowEnd > pageCount - 2) {
      return [1, ...this.#getPageRange(pageCount - maxPages + 3, pageCount)];
    }

    return [1, ...this.#getPageRange(windowStart, windowEnd), pageCount];
  }

  #getPageRange(first: number, last: number): number[] {
    return Array.from({ length: last - first + 1 }, (_, i) => first + i);
  }

  #setPageCount(): void {
    if (this.itemCount === 0 || this.pageSize === 0) {
      this.pageCount = 0;
      return;
    }

    this.pageCount = Math.ceil(this.itemCount / this.pageSize);
  }

  #setDisplayedPages(): void {
    this.displayedPages = this.#getDisplayedPageNumbers();


    const gapIndexes: number[] = [];
    let previousPage = 0;
    this.displayedPages.forEach((page, index) => {
      if (page - previousPage > 1) {
        gapIndexes.push(index);
      }
      previousPage = page;
    });
    if (previousPage < this.pageCount) {
      gapIndexes.push(this.displayedPages.length);
    }

    // Ellipses count toward maxPages, so they fill only the unused slots.
    this.#ellipsisIndexes = gapIndexes.slice(
      0,
      this.maxPages - this.displayedPages.length,
    );
  }

  #moveFocusToTop(): void {
    this.contentWrapper?.nativeElement.focus();
  }
}
