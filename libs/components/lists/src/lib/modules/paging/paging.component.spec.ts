import { DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, expectAsync } from '@skyux-sdk/testing';
import { SkyLiveAnnouncerService } from '@skyux/core';

import { SkyPagingWithContentTestComponent } from './fixtures/paging-with-content.component.fixture';
import { SkyPagingTestComponent } from './fixtures/paging.component.fixture';
import { SkyPagingFixturesModule } from './fixtures/paging.module.fixture';

describe('Paging component', () => {
  function getPagingSelector(type: string): string {
    if (type === 'next' || type === 'previous') {
      return '.sky-paging-btn[sky-cmp-id="' + type + '"]';
    } else {
      return '.sky-list-paging-link button[sky-cmp-id="' + type + '"]';
    }
  }

  function clickPageButton(
    fixture: ComponentFixture<unknown>,
    button: string,
  ): void {
    fixture.debugElement
      .query(By.css(getPagingSelector(button)))
      .triggerEventHandler('click', undefined);

    fixture.detectChanges();
  }

  function getWaitInfo(fixture: ComponentFixture<unknown>): {
    isWaiting: boolean;
    ariaLabel?: string;
  } {
    const firstChild = (fixture.nativeElement as HTMLElement)
      .querySelector('sky-paging')
      ?.childNodes.item(0);

    if (firstChild?.nodeName === 'SKY-WAIT') {
      const waitMaskEl = (firstChild as HTMLElement).querySelector(
        '.sky-wait-mask',
      );

      return {
        isWaiting: !!waitMaskEl,
        ariaLabel: waitMaskEl?.ariaLabel ?? undefined,
      };
    }

    return {
      isWaiting: false,
    };
  }

  describe('without content', () => {
    let component: SkyPagingTestComponent;
    let fixture: ComponentFixture<SkyPagingTestComponent>;
    let element: DebugElement;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [SkyPagingFixturesModule],
      });

      fixture = TestBed.createComponent(SkyPagingTestComponent);
      element = fixture.debugElement;
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    function getActivePageNumbers(): number[] {
      return element
        .queryAll(By.css('.sky-list-paging-link'))
        .map((el) => parseInt(el.nativeElement.innerText));
    }

    function verifyDisabled(elem: DebugElement): void {
      expect(elem.nativeElement.disabled).toBeTruthy();
    }

    function verifyEnabled(elem: DebugElement): void {
      expect(elem.nativeElement.disabled).toBeFalsy();
    }

    describe('with 8 items', () => {
      it('should show the first and last pages', () => {
        expect(getActivePageNumbers()).toEqual([1, 4]);
      });

      it('should have a disabled previous button', () => {
        const elem = element.query(By.css(getPagingSelector('previous')));
        verifyDisabled(elem);
      });

      it('should have an enabled next button', () => {
        const elem = element.query(By.css(getPagingSelector('next')));
        verifyEnabled(elem);
      });

      it('should show selected page 1 with special style', () => {
        expect(
          element
            .query(By.css(getPagingSelector('1')))
            .nativeElement.classList.contains('sky-paging-current'),
        ).toBe(true);
      });

      it('should not let you change page number to 5', () => {
        component.pagingComponent.setPage(5);
        fixture.detectChanges();

        expect(
          element
            .query(By.css(getPagingSelector('1')))
            .nativeElement.classList.contains('sky-paging-current'),
        ).toBe(true);
      });

      it('should not let you set page number to 0', () => {
        component.pagingComponent.setPage(0);
        fixture.detectChanges();

        expect(
          element
            .query(By.css(getPagingSelector('1')))
            .nativeElement.classList.contains('sky-paging-current'),
        ).toBe(true);
      });

      it('should set page count to 0 when pageSize is set to 0', () => {
        fixture.componentRef.setInput('pageSize', 0);
        component.pagingComponent.setPage(0);
        fixture.detectChanges();

        expect(component.pagingComponent.pageCount).toEqual(0);
      });

      describe('after selecting page 3', () => {
        beforeEach(() => {
          fixture.componentRef.setInput('currentPage', 3);
          fixture.detectChanges();
        });

        it('should have an enabled previous button', () => {
          const elem = element.query(By.css(getPagingSelector('previous')));
          verifyEnabled(elem);
        });

        it('should have an enabled next button', () => {
          const elem = element.query(By.css(getPagingSelector('next')));
          verifyEnabled(elem);
        });

        it('should show selected page 3 with special style', () => {
          expect(
            element
              .query(By.css(getPagingSelector('3')))
              .nativeElement.classList.contains('sky-paging-current'),
          ).toBe(true);
        });

        it('should show the first, current, and last pages', () => {
          expect(getActivePageNumbers()).toEqual([1, 3, 4]);
        });

        describe('and clicking next', () => {
          beforeEach(() => {
            clickPageButton(fixture, 'next');
          });

          it('should have enabled previous button', () => {
            const elem = element.query(By.css(getPagingSelector('previous')));
            verifyEnabled(elem);
          });

          it('should have disabled next button', () => {
            const elem = element.query(By.css(getPagingSelector('next')));
            verifyDisabled(elem);
          });

          it('should not display a wait', () => {
            expect(getWaitInfo(fixture).isWaiting).toBeFalse();
          });
        });

        describe('and clicking previous twice', () => {
          beforeEach(() => {
            clickPageButton(fixture, 'previous');
            clickPageButton(fixture, 'previous');
          });

          it('should have disabled previous button', () => {
            const elem = element.query(By.css(getPagingSelector('previous')));
            verifyDisabled(elem);
          });

          it('should have enabled next button', () => {
            const elem = element.query(By.css(getPagingSelector('next')));
            verifyEnabled(elem);
          });

          it('should show selected page 1 with special style', () => {
            expect(
              element
                .query(By.css(getPagingSelector('1')))
                .nativeElement.classList.contains('sky-paging-current'),
            ).toBe(true);
          });
        });
      });

      it('should default to last page if pageNumber set over', () => {
        fixture.componentRef.setInput('currentPage', 12);
        fixture.detectChanges();

        expect(component.pagingComponent.currentPage).toBe(4);
      });

      describe('binding changes', () => {
        it('should react properly when currentPage is changed', () => {
          fixture.componentRef.setInput('currentPage', 2);
          fixture.detectChanges();

          expect(
            element
              .query(By.css(getPagingSelector('2')))
              .nativeElement.classList.contains('sky-paging-current'),
          ).toBe(true);

          expect(
            element.query(By.css(getPagingSelector('previous'))).nativeElement
              .disabled,
          ).toBeFalsy();

          expect(
            element.query(By.css(getPagingSelector('next'))).nativeElement
              .disabled,
          ).toBeFalsy();
        });

        it('should react properly when itemCount is changed', () => {
          fixture.componentRef.setInput('itemCount', 3);
          fixture.detectChanges();

          expect(element.query(By.css(getPagingSelector('3')))).toBeNull();
        });

        it('should react properly when pageSize is changed', () => {
          fixture.componentRef.setInput('pageSize', 4);
          fixture.detectChanges();

          expect(element.query(By.css(getPagingSelector('3')))).toBeNull();
        });

        it('should react properly when maxPages is changed', () => {
          fixture.componentRef.setInput('maxPages', 4);
          fixture.detectChanges();

          expect(element.query(By.css(getPagingSelector('4')))).not.toBeNull();
        });
      });

      describe('accessibility', () => {
        it('should have a nav role on the parent element with a given aria-label', () => {
          fixture.componentRef.setInput('label', 'My label');
          fixture.detectChanges();

          const navElement = element.query(
            By.css('nav.sky-paging'),
          ).nativeElement;

          expect(navElement.getAttribute('aria-label')).toBe('My label');
        });

        it('should have a nav role on the parent element with a default aria-label', () => {
          const navElement = element.query(
            By.css('nav.sky-paging'),
          ).nativeElement;

          expect(navElement.getAttribute('aria-label')).toBe('Pagination');
        });

        it('should have aria-label on each of the next and previous buttons', () => {
          const prevElement = element.query(
            By.css(getPagingSelector('previous')),
          ).nativeElement;

          expect(prevElement.getAttribute('aria-label')).toBe('Previous');

          const nextElement = element.query(
            By.css(getPagingSelector('next')),
          ).nativeElement;

          expect(nextElement.getAttribute('aria-label')).toBe('Next');
        });

        it('should show the correct pages for an even number of maximum pages', () => {
          fixture.componentRef.setInput('itemCount', 16);
          fixture.componentRef.setInput('maxPages', 6);
          fixture.detectChanges();

          let pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 2, 3, 4, 8]);

          fixture.componentRef.setInput('currentPage', 2);
          fixture.detectChanges();
          pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 2, 3, 4, 8]);

          fixture.componentRef.setInput('currentPage', 4);
          fixture.detectChanges();
          pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 4, 5, 8]);

          fixture.componentRef.setInput('currentPage', 7);
          fixture.detectChanges();
          pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 5, 6, 7, 8]);

          fixture.componentRef.setInput('currentPage', 8);
          fixture.detectChanges();
          pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 5, 6, 7, 8]);
        });

        it('should show the correct pages for an odd number of maximum pages', () => {
          fixture.componentRef.setInput('itemCount', 16);
          fixture.componentRef.setInput('maxPages', 5);
          fixture.detectChanges();

          let pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 2, 3, 8]);

          fixture.componentRef.setInput('currentPage', 2);
          fixture.detectChanges();
          pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 2, 3, 8]);

          fixture.componentRef.setInput('currentPage', 4);
          fixture.detectChanges();
          pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 4, 8]);

          fixture.componentRef.setInput('currentPage', 7);
          fixture.detectChanges();
          pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 6, 7, 8]);

          fixture.componentRef.setInput('currentPage', 8);
          fixture.detectChanges();
          pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 6, 7, 8]);
        });

        it('should show the correct pages when maximum pages are >= the page count', () => {
          fixture.componentRef.setInput('itemCount', 12);
          fixture.componentRef.setInput('maxPages', 6);
          fixture.detectChanges();

          let pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 2, 3, 4, 5, 6]);

          fixture.componentRef.setInput('currentPage', 3);
          fixture.detectChanges();
          pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 2, 3, 4, 5, 6]);

          fixture.componentRef.setInput('currentPage', 6);
          fixture.detectChanges();
          pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 2, 3, 4, 5, 6]);

          fixture.componentRef.setInput('maxPages', 8);
          fixture.detectChanges();
          pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 2, 3, 4, 5, 6]);

          fixture.componentRef.setInput('currentPage', 1);
          fixture.detectChanges();
          pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 2, 3, 4, 5, 6]);

          fixture.componentRef.setInput('currentPage', 3);
          fixture.detectChanges();
          pageNumbers = getActivePageNumbers();
          expect(pageNumbers).toEqual([1, 2, 3, 4, 5, 6]);
        });

        it('should have an aria label for page number link', () => {
          fixture.componentRef.setInput('currentPage', 1);
          fixture.componentRef.setInput('maxPages', 8);
          fixture.detectChanges();

          const pageElement = element.query(By.css(getPagingSelector('2')))
            .nativeElement as HTMLButtonElement;

          expect(pageElement.ariaLabel).toBe('Page 2');
        });

        it('should be accessible', async () => {
          fixture.detectChanges();
          await fixture.whenStable();
          await expectAsync(fixture.nativeElement).toBeAccessible();
        });
      });
    });
  });

  describe('large page ranges', () => {
    let fixture: ComponentFixture<SkyPagingTestComponent>;
    let element: DebugElement;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [SkyPagingFixturesModule],
      });

      fixture = TestBed.createComponent(SkyPagingTestComponent);
      element = fixture.debugElement;
      fixture.detectChanges();

      fixture.componentRef.setInput('itemCount', 630);
      fixture.componentRef.setInput('pageSize', 10);
      fixture.componentRef.setInput('maxPages', 5);
      fixture.componentRef.setInput('currentPage', 5);
      fixture.detectChanges();
    });

    function getPageNumbers(): number[] {
      return element
        .queryAll(By.css('.sky-list-paging-link'))
        .map((el) => parseInt(el.nativeElement.innerText));
    }

    function getEllipsisButtons(): DebugElement[] {
      return element.queryAll(By.css('button.sky-paging-ellipsis'));
    }

    function getPageInput(): HTMLInputElement | null {
      const input = element.query(By.css('input.sky-paging-page-input'));
      return input ? (input.nativeElement as HTMLInputElement) : null;
    }

    it('should show every page when the page count fits the limit', () => {
      fixture.componentRef.setInput('itemCount', 30);
      fixture.componentRef.setInput('currentPage', 2);
      fixture.detectChanges();

      expect(getPageNumbers()).toEqual([1, 2, 3]);
      expect(getEllipsisButtons().length).toBe(0);
    });

    it('should hide navigation when there are zero or one pages', () => {
      fixture.componentRef.setInput('itemCount', 0);
      fixture.detectChanges();
      expect(element.query(By.css('nav.sky-paging'))).toBeNull();

      fixture.componentRef.setInput('itemCount', 10);
      fixture.detectChanges();
      expect(element.query(By.css('nav.sky-paging'))).toBeNull();
    });

    it('should open a labelled page input from either ellipsis button', () => {
      const ellipsisButtons = getEllipsisButtons();
      expect(ellipsisButtons.length).toBe(2);
      expect(
        ellipsisButtons.map((button) =>
          button.nativeElement.getAttribute('aria-label'),
        ),
      ).toEqual(['Jump to page', 'Jump to page']);
      if (ellipsisButtons.length !== 2) {
        return;
      }

      const firstEllipsis = ellipsisButtons[0];
      firstEllipsis.triggerEventHandler('click');
      fixture.detectChanges();
      let input = getPageInput();
      expect(input).not.toBeNull();
      if (!input) {
        return;
      }
      expect(input.getAttribute('aria-label')).toBe('Page');
      expect(input.labels?.[0].textContent?.trim()).toBe('Page');

      input.value = '6';
      input.dispatchEvent(new Event('input'));
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }));
      fixture.detectChanges();
      expect(fixture.componentInstance.pagingComponent.currentPage).toBe(5);
      expect(getPageInput()).not.toBeNull();

      input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape' }));
      fixture.detectChanges();

      expect(getPageInput()).toBeNull();
      expect(fixture.componentInstance.pagingComponent.currentPage).toBe(5);
      expect(document.activeElement).toBe(firstEllipsis.nativeElement);

      const secondEllipsis = getEllipsisButtons()[1];
      expect(secondEllipsis).toBeDefined();
      if (!secondEllipsis) {
        return;
      }
      secondEllipsis.triggerEventHandler('click');
      fixture.detectChanges();
      input = getPageInput();
      expect(input).not.toBeNull();
      if (input) {
        expect(input.getAttribute('aria-label')).toBe('Page');
      }
    });

    it('should stop Escape keyup from reaching document listeners', () => {
      const ellipsisButton = getEllipsisButtons()[0];
      expect(ellipsisButton).toBeDefined();
      if (!ellipsisButton) {
        return;
      }

      ellipsisButton.triggerEventHandler('click');
      fixture.detectChanges();
      const input = getPageInput();
      expect(input).not.toBeNull();
      if (!input) {
        return;
      }

      const documentKeyupListener = jasmine.createSpy('documentKeyup');
      document.addEventListener('keyup', documentKeyupListener);
      input.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
      );
      fixture.detectChanges();
      document.activeElement?.dispatchEvent(
        new KeyboardEvent('keyup', { key: 'Escape', bubbles: true }),
      );
      fixture.detectChanges();
      document.removeEventListener('keyup', documentKeyupListener);

      expect(documentKeyupListener).not.toHaveBeenCalled();
      expect(getPageInput()).toBeNull();
    });

    it('should position the page input label with default-theme spacing', () => {
      const ellipsisButton = getEllipsisButtons()[0];
      expect(ellipsisButton).toBeDefined();
      if (!ellipsisButton) {
        return;
      }

      ellipsisButton.triggerEventHandler('click');
      fixture.detectChanges();

      const label = element.query(By.css('.sky-paging-page-input-label'))
        .nativeElement as HTMLElement;
      const styles = getComputedStyle(label);

      expect(styles.float).toBe('left');
      expect(parseFloat(styles.gap)).toBeGreaterThan(0);
      expect(parseFloat(styles.marginLeft)).toBeGreaterThan(0);
    });

    it('should navigate to a valid integer entered from an ellipsis', () => {
      const pageChangeSpy = spyOn(
        fixture.componentInstance.pagingComponent.currentPageChange,
        'emit',
      );
      const ellipsisButtons = getEllipsisButtons();
      expect(ellipsisButtons.length).toBeGreaterThan(0);
      if (!ellipsisButtons[1]) {
        return;
      }
      ellipsisButtons[1].triggerEventHandler('click');
      fixture.detectChanges();

      const input = getPageInput();
      expect(input).not.toBeNull();
      if (!input) {
        return;
      }
      input.value = '42';
      input.dispatchEvent(new Event('input'));
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      fixture.detectChanges();

      expect(fixture.componentInstance.pagingComponent.currentPage).toBe(42);
      expect(pageChangeSpy).toHaveBeenCalledOnceWith(42);
    });

    it('should not navigate for empty, fractional, or out-of-range values', () => {
      const pageChangeSpy = spyOn(
        fixture.componentInstance.pagingComponent.currentPageChange,
        'emit',
      );
      const ellipsisButtons = getEllipsisButtons();
      expect(ellipsisButtons.length).toBeGreaterThan(0);
      if (!ellipsisButtons[0]) {
        return;
      }
      ellipsisButtons[0].triggerEventHandler('click');
      fixture.detectChanges();

      const input = getPageInput();
      expect(input).not.toBeNull();
      if (!input) {
        return;
      }
      for (const value of ['', '1.5', '0', '64']) {
        input.value = value;
        input.dispatchEvent(new Event('input'));
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
        fixture.detectChanges();

        expect(fixture.componentInstance.pagingComponent.currentPage).toBe(5);
        expect(pageChangeSpy).not.toHaveBeenCalled();
        expect(input.getAttribute('aria-invalid')).toBe('true');
        const errorId = input.getAttribute('aria-describedby');
        expect(
          element.nativeElement.querySelector(`[id="${errorId}"]`),
        ).toHaveText('Enter a whole number from 1 to 63.');
      }

      input.value = '63';
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      expect(input.hasAttribute('aria-invalid')).toBeFalse();
      expect(input.hasAttribute('aria-describedby')).toBeFalse();

      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      fixture.detectChanges();
      expect(pageChangeSpy).toHaveBeenCalledOnceWith(63);
      expect(getPageInput()).toBeNull();
    });

    describe('a11y', () => {
      it('should be accessible with the jump input closed, open, and invalid', async () => {
        await expectAsync(fixture.nativeElement).toBeAccessible();

        getEllipsisButtons()[0].nativeElement.click();
        fixture.detectChanges();
        const input = getPageInput()!;
        expect(document.activeElement).toBe(input);
        await expectAsync(fixture.nativeElement).toBeAccessible();

        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
        fixture.detectChanges();
        expect(input.getAttribute('aria-invalid')).toBe('true');
        await expectAsync(fixture.nativeElement).toBeAccessible();
      });
    });
  });

  describe('page layout', () => {
    let fixture: ComponentFixture<SkyPagingTestComponent>;

    function getLayout(
      pageCount: number,
      currentPage: number,
      maxPages: number,
    ): string {
      fixture.componentRef.setInput('pageSize', 1);
      fixture.componentRef.setInput('itemCount', pageCount);
      fixture.componentRef.setInput('maxPages', maxPages);
      fixture.componentRef.setInput('currentPage', currentPage);
      fixture.detectChanges();

      return fixture.debugElement
        .queryAll(By.css('.sky-list-paging-link, .sky-paging-ellipsis'))
        .map((el) => (el.nativeElement as HTMLElement).textContent?.trim())
        .join(' ');
    }

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [SkyPagingFixturesModule],
      });

      fixture = TestBed.createComponent(SkyPagingTestComponent);
    });

    it('should show every page when they fit within maxPages', () => {
      expect(getLayout(3, 2, 5)).toBe('1 2 3');
    });

    it('should count each ellipsis toward maxPages', () => {
      expect(getLayout(10, 1, 5)).toBe('1 2 3 … 10');
      expect(getLayout(10, 7, 6)).toBe('1 … 7 8 … 10');
      expect(getLayout(63, 63, 5)).toBe('1 … 61 62 63');
      expect(getLayout(63, 5, 5)).toBe('1 … 5 … 63');
      expect(getLayout(63, 5, 7)).toBe('1 … 4 5 6 … 63');
      expect(getLayout(20, 10, 5)).toBe('1 … 10 … 20');
      expect(getLayout(25, 10, 10)).toBe('1 … 8 9 10 11 12 13 … 25');
    });

    it('should prioritize the current page, then the first and last pages, when maxPages is less than 5', () => {
      expect(getLayout(20, 10, 4)).toBe('1 … 10 20');
      expect(getLayout(20, 1, 4)).toBe('1 … 20');
      expect(getLayout(20, 10, 3)).toBe('1 10 20');
      expect(getLayout(20, 20, 2)).toBe('1 20');
      expect(getLayout(20, 10, 1)).toBe('10');
    });

    it('should jump to a page from an ellipsis', () => {
      getLayout(63, 5, 7);
      const ellipsis = fixture.debugElement.queryAll(
        By.css('.sky-paging-ellipsis'),
      )[1];
      ellipsis.nativeElement.click();
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector(
        '.sky-paging-page-input',
      ) as HTMLInputElement;
      input.value = '40';
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      fixture.detectChanges();

      expect(fixture.componentInstance.pagingComponent.currentPage).toBe(40);
      expect(getLayout(63, 40, 7)).toBe('1 … 39 40 41 … 63');
    });

    it('should be accessible', async () => {
      getLayout(63, 5, 7);
      await fixture.whenStable();
      await expectAsync(fixture.nativeElement).toBeAccessible();
    });
  });

  describe('with content', () => {
    let fixture: ComponentFixture<SkyPagingWithContentTestComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [SkyPagingFixturesModule],
      });

      fixture = TestBed.createComponent(SkyPagingWithContentTestComponent);
      fixture.detectChanges();
    });

    it('should display a wait when changing pages', () => {
      expect(getWaitInfo(fixture).isWaiting).toBeFalse();

      const liveAnnouncerSvc = TestBed.inject(SkyLiveAnnouncerService);
      const announceSpy = spyOn(liveAnnouncerSvc, 'announce');

      clickPageButton(fixture, '2');

      const waitInfo = getWaitInfo(fixture);

      expect(waitInfo.isWaiting).toBeTrue();
      expect(waitInfo.ariaLabel).toBe('Loading page 2');

      expect(announceSpy).toHaveBeenCalledOnceWith('Loading page 2');
      announceSpy.calls.reset();

      fixture.componentInstance.finishLoading();
      fixture.detectChanges();

      expect(getWaitInfo(fixture).isWaiting).toBeFalse();

      expect(announceSpy).toHaveBeenCalledOnceWith('Page 2 loaded.');
    });

    it('should set focus to the top of the paged contents and update the ARIA label when loading is complete', () => {
      const wrapperEl = (fixture.nativeElement as HTMLElement).querySelector(
        '.sky-paging-content-wrapper',
      );

      expect(wrapperEl?.ariaLabel).toBe('Page 1 of 12');

      clickPageButton(fixture, '2');

      expect(document.activeElement).not.toBe(wrapperEl);

      fixture.componentInstance.finishLoading();
      fixture.detectChanges();

      expect(document.activeElement).toBe(wrapperEl);

      expect(wrapperEl?.ariaLabel).toBe('Page 2 of 12');
    });

    it('should load the requested page when jumping through an ellipsis', () => {
      const ellipsisButton = (
        fixture.nativeElement as HTMLElement
      ).querySelector('button.sky-paging-ellipsis') as HTMLButtonElement;
      expect(ellipsisButton).not.toBeNull();
      if (!ellipsisButton) {
        return;
      }
      ellipsisButton.click();
      fixture.detectChanges();

      const input = (fixture.nativeElement as HTMLElement).querySelector(
        'input.sky-paging-page-input',
      ) as HTMLInputElement;
      expect(input).not.toBeNull();
      if (!input) {
        return;
      }
      input.value = '8';
      input.dispatchEvent(new Event('input'));
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      fixture.detectChanges();

      expect(getWaitInfo(fixture).isWaiting).toBeTrue();
      expect(getWaitInfo(fixture).ariaLabel).toBe('Loading page 8');

      const wrapperEl = (fixture.nativeElement as HTMLElement).querySelector(
        '.sky-paging-content-wrapper',
      );
      fixture.componentInstance.finishLoading();
      fixture.detectChanges();

      expect(getWaitInfo(fixture).isWaiting).toBeFalse();
      expect(document.activeElement).toBe(wrapperEl);
      expect(wrapperEl?.ariaLabel).toBe('Page 8 of 12');
    });
  });
});
