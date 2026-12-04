import { ApplicationRef } from '@angular/core';
import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  flush,
  flushMicrotasks,
  tick,
} from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, expectAsync } from '@skyux-sdk/testing';
import { SkyLiveAnnouncerService, provideNoopSkyAnimations } from '@skyux/core';

import { SkyCopyToClipboard } from './copy-to-clipboard';
import { CopyToClipboardFixture } from './fixtures/copy-to-clipboard-fixture';

describe('Copy to clipboard', () => {
  let fixture: ComponentFixture<CopyToClipboardFixture>;
  let announceSpy: jasmine.Spy;

  function getButton(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('sky-copy-to-clipboard button');
  }

  function getButtonHost(): HTMLElement {
    return fixture.nativeElement.querySelector(
      'sky-copy-to-clipboard sky-button',
    );
  }

  function getAccessibleLabel(): string | null {
    return getButton().getAttribute('aria-label');
  }

  function getPopover(): HTMLElement | null {
    return document.querySelector('.sky-popover-container');
  }

  function getPopoverText(): string[] {
    const body = getPopover()?.querySelector('.sky-popover-body');
    const lines = Array.from(body?.querySelectorAll('div') ?? []);

    return (lines.length ? lines : [body]).map(
      (line) => line?.textContent?.trim() ?? '',
    );
  }

  function detectChangesFakeAsync(): void {
    fixture.detectChanges();
    // 16ms is the fakeAsync time for requestAnimationFrame, simulating 60fps.
    tick(16);
    fixture.detectChanges();
    tick(16);
  }

  function clickButton(): void {
    getButton().click();
    detectChangesFakeAsync();
  }

  function validateAutoDismissDuration(
    token: string,
    expectedDuration: number,
  ): void {
    spyOn(navigator.clipboard, 'writeText').and.resolveTo();
    fixture.nativeElement
      .querySelector('sky-copy-to-clipboard')
      .style.setProperty('--sky-duration-auto_dismiss', token);
    fixture.detectChanges();

    clickButton();
    tick(expectedDuration - 100);
    detectChangesFakeAsync();

    expect(getPopover()).toExist();

    tick(100);
    detectChangesFakeAsync();

    expect(getPopover()).toBeNull();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideNoopSkyAnimations()],
    });

    announceSpy = spyOn(TestBed.inject(SkyLiveAnnouncerService), 'announce');
    fixture = TestBed.createComponent(CopyToClipboardFixture);
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should use a default accessible label', () => {
    fixture.detectChanges();

    expect(getAccessibleLabel()).toBe('Copy to clipboard');
  });

  it('should include the copy target descriptor in the accessible label', () => {
    fixture.componentInstance.copyTargetDescriptor.set('URL');
    fixture.detectChanges();

    expect(getAccessibleLabel()).toBe('Copy URL to clipboard');
  });

  it('should show a secondary button by default', () => {
    const defaultFixture = TestBed.createComponent(SkyCopyToClipboard);
    defaultFixture.componentRef.setInput(
      'copyTarget',
      document.createElement('span'),
    );
    defaultFixture.detectChanges();

    const button: HTMLButtonElement =
      defaultFixture.nativeElement.querySelector('button');

    expect(button).toHaveCssClass('sky-btn-default');
    expect(button.textContent?.trim()).toBe('Copy');
  });

  it('should show an icon-only borderless button', () => {
    fixture.detectChanges();

    expect(getButton()).toHaveCssClass('sky-btn-icon-borderless');
    expect(getButton().textContent?.trim()).toBe('');
  });

  describe('default button style', () => {
    beforeEach(() => {
      fixture.componentInstance.buttonStyle.set('default');
    });

    it('should show a secondary button with the default visible label', () => {
      fixture.detectChanges();

      expect(getButton()).toHaveCssClass('sky-btn-default');
      expect(getButton().querySelector('sky-icon')).toExist();
      expect(getButton().textContent?.trim()).toBe('Copy');
    });

    it('should keep the visible label and include the copy target descriptor in the accessible label', () => {
      fixture.componentInstance.copyTargetDescriptor.set('event link');
      fixture.detectChanges();

      expect(getButton().textContent?.trim()).toBe('Copy');
      expect(getAccessibleLabel()).toBe('Copy event link to clipboard');
    });

    it('should show the result without changing its label', fakeAsync(() => {
      spyOn(navigator.clipboard, 'writeText').and.resolveTo();
      fixture.detectChanges();

      clickButton();

      expect(getButton().textContent?.trim()).toBe('Copy');
      expect(getPopoverText()).toEqual(['Copied to clipboard']);

      flush();
    }));
  });

  it('should not attach the popover before text is copied', () => {
    fixture.detectChanges();

    expect(getButtonHost().hasAttribute('aria-expanded')).toBeFalse();
    expect(getButtonHost().hasAttribute('aria-controls')).toBeFalse();
  });

  it('should copy the current value of an input target', fakeAsync(() => {
    const writeTextSpy = spyOn(
      navigator.clipboard,
      'writeText',
    ).and.resolveTo();
    fixture.componentInstance.target.set('input');
    fixture.detectChanges();

    const input: HTMLInputElement =
      fixture.nativeElement.querySelector('input');
    input.value = 'https://www.example.com/events/edited';

    clickButton();

    expect(writeTextSpy).toHaveBeenCalledOnceWith(
      'https://www.example.com/events/edited',
    );

    flush();
  }));

  it('should copy the current value of a textarea target', fakeAsync(() => {
    const writeTextSpy = spyOn(
      navigator.clipboard,
      'writeText',
    ).and.resolveTo();
    fixture.componentInstance.target.set('textarea');
    fixture.detectChanges();

    const textarea: HTMLTextAreaElement =
      fixture.nativeElement.querySelector('textarea');
    textarea.value = '  Doors open at 6 PM.\n';

    clickButton();

    expect(writeTextSpy).toHaveBeenCalledOnceWith('  Doors open at 6 PM.\n');

    flush();
  }));

  it('should copy the target text without surrounding whitespace and show a success message', fakeAsync(() => {
    const writeTextSpy = spyOn(
      navigator.clipboard,
      'writeText',
    ).and.resolveTo();
    fixture.detectChanges();

    clickButton();

    expect(writeTextSpy).toHaveBeenCalledOnceWith(
      'https://www.example.com/events/annual-gala',
    );
    expect(announceSpy).toHaveBeenCalledOnceWith('Copied to clipboard');
    expect(getPopover()).toHaveCssClass('sky-popover-info');
    expect(getPopoverText()).toEqual(['Copied to clipboard']);
    expect(getButtonHost().getAttribute('aria-expanded')).toBe('true');
  }));

  it('should not clear the shared announcement before it has announced anything', fakeAsync(() => {
    spyOn(navigator.clipboard, 'writeText').and.resolveTo();
    const clearSpy = spyOn(TestBed.inject(SkyLiveAnnouncerService), 'clear');
    fixture.detectChanges();

    clickButton();

    expect(clearSpy).not.toHaveBeenCalled();
    expect(announceSpy).toHaveBeenCalledOnceWith('Copied to clipboard');

    flush();
  }));

  it('should clear its announcement before announcing again in a later task', fakeAsync(() => {
    spyOn(navigator.clipboard, 'writeText').and.resolveTo();
    const clearSpy = spyOn(TestBed.inject(SkyLiveAnnouncerService), 'clear');
    fixture.detectChanges();

    clickButton();
    announceSpy.calls.reset();

    getButton().click();
    flushMicrotasks();

    expect(clearSpy).toHaveBeenCalledTimes(1);
    expect(announceSpy).not.toHaveBeenCalled();

    tick();

    expect(announceSpy).toHaveBeenCalledOnceWith('Copied to clipboard');

    flush();
  }));

  describe('when the previous result never reports that it closed', () => {
    beforeEach(() => {
      fixture.detectChanges();
      const component = fixture.debugElement.query(
        By.directive(SkyCopyToClipboard),
      ).componentInstance;
      spyOn(component, 'onPopoverClosed');
    });

    it('should still show the new result', fakeAsync(() => {
      const writeTextSpy = spyOn(navigator.clipboard, 'writeText').and.callFake(
        () =>
          writeTextSpy.calls.count() === 1
            ? Promise.resolve()
            : Promise.reject(new DOMException('Denied', 'NotAllowedError')),
      );

      clickButton();
      clickButton();

      expect(announceSpy).toHaveBeenCalledTimes(2);

      tick(1000);
      detectChangesFakeAsync();
      TestBed.inject(ApplicationRef).tick();
      detectChangesFakeAsync();

      expect(
        document.querySelector('.sky-popover-container.sky-popover-danger'),
      ).toExist();

      flush();
    }));

    it('should not show the new result after it is destroyed', fakeAsync(() => {
      spyOn(navigator.clipboard, 'writeText').and.resolveTo();

      clickButton();
      clickButton();
      fixture.destroy();
      tick(1000);

      expect(getPopover()).toBeNull();

      flush();
    }));
  });

  it('should throw instead of reporting a failed copy when the target is not an element', fakeAsync(() => {
    const writeTextSpy = spyOn(
      navigator.clipboard,
      'writeText',
    ).and.resolveTo();
    const targetlessFixture = TestBed.createComponent(SkyCopyToClipboard);
    targetlessFixture.componentRef.setInput('copyTarget', {} as HTMLElement);
    targetlessFixture.detectChanges();

    targetlessFixture.nativeElement.querySelector('button').click();

    expect(() => flushMicrotasks()).toThrowError(/TypeError/);
    expect(writeTextSpy).not.toHaveBeenCalled();
    expect(announceSpy).not.toHaveBeenCalled();
  }));

  it('should close the success message after 6 seconds when the theme has no auto-dismiss duration', fakeAsync(() => {
    spyOn(navigator.clipboard, 'writeText').and.resolveTo();
    fixture.detectChanges();

    clickButton();
    tick(5900);
    detectChangesFakeAsync();

    expect(getPopover()).toExist();

    tick(100);
    detectChangesFakeAsync();

    expect(getPopover()).toBeNull();
    expect(getButtonHost().hasAttribute('aria-expanded')).toBeFalse();
  }));

  it('should close the success message after a theme auto-dismiss duration in milliseconds', fakeAsync(() => {
    validateAutoDismissDuration('1500ms', 1500);
  }));

  it('should close the success message after a theme auto-dismiss duration in seconds', fakeAsync(() => {
    validateAutoDismissDuration('1.5s', 1500);
  }));

  it('should close the success message after 6 seconds when the theme auto-dismiss duration has no unit', fakeAsync(() => {
    validateAutoDismissDuration('1500', 6000);
  }));

  it('should close the success message after 6 seconds when the theme auto-dismiss duration has an unrecognized unit', fakeAsync(() => {
    validateAutoDismissDuration('2minutes', 6000);
  }));

  it('should close the success message after 6 seconds when the theme auto-dismiss duration is zero', fakeAsync(() => {
    validateAutoDismissDuration('0ms', 6000);
  }));

  it('should show a failure message that stays open', fakeAsync(() => {
    spyOn(navigator.clipboard, 'writeText').and.rejectWith(
      new DOMException('Denied', 'NotAllowedError'),
    );
    fixture.detectChanges();

    clickButton();
    tick(6000);
    detectChangesFakeAsync();

    expect(announceSpy).toHaveBeenCalledOnceWith(
      'Copy to clipboard failed. Try copying the text manually.',
    );
    expect(getPopover()).toHaveCssClass('sky-popover-danger');
    expect(getPopoverText()).toEqual([
      'Copy to clipboard failed.',
      'Try copying the text manually.',
    ]);

    getButton().dispatchEvent(
      new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }),
    );
    detectChangesFakeAsync();

    expect(getPopover()).toBeNull();
  }));

  it('should copy again when clicked while the message is showing', fakeAsync(() => {
    const writeTextSpy = spyOn(navigator.clipboard, 'writeText').and.callFake(
      () =>
        writeTextSpy.calls.count() === 1
          ? Promise.resolve()
          : Promise.reject(new DOMException('Denied', 'NotAllowedError')),
    );
    fixture.detectChanges();

    clickButton();
    fixture.componentInstance.text.set('GALA-2026-0412');
    fixture.detectChanges();
    clickButton();
    detectChangesFakeAsync();

    expect(writeTextSpy.calls.allArgs()).toEqual([
      ['https://www.example.com/events/annual-gala'],
      ['GALA-2026-0412'],
    ]);
    expect(announceSpy).toHaveBeenCalledTimes(2);
    expect(getPopover()).toHaveCssClass('sky-popover-danger');
    expect(getPopoverText()).toEqual([
      'Copy to clipboard failed.',
      'Try copying the text manually.',
    ]);

    flush();
  }));

  it('should report only the latest result when clicked again while a message is closing', fakeAsync(() => {
    const writeTextSpy = spyOn(navigator.clipboard, 'writeText').and.callFake(
      () =>
        writeTextSpy.calls.count() === 3
          ? Promise.reject(new DOMException('Denied', 'NotAllowedError'))
          : Promise.resolve(),
    );
    fixture.detectChanges();

    clickButton();
    getButton().click();
    getButton().click();
    detectChangesFakeAsync();
    detectChangesFakeAsync();

    expect(writeTextSpy).toHaveBeenCalledTimes(3);
    expect(announceSpy.calls.allArgs()).toEqual([
      ['Copied to clipboard'],
      ['Copy to clipboard failed. Try copying the text manually.'],
    ]);
    expect(getPopover()).toHaveCssClass('sky-popover-danger');

    flush();
  }));

  it('should announce once when copies overlap', fakeAsync(() => {
    spyOn(navigator.clipboard, 'writeText').and.resolveTo();
    fixture.detectChanges();

    getButton().click();
    getButton().click();
    detectChangesFakeAsync();

    expect(announceSpy).toHaveBeenCalledOnceWith('Copied to clipboard');
    expect(getPopoverText()).toEqual(['Copied to clipboard']);

    flush();
  }));

  it('should not report a pending result after it is destroyed', fakeAsync(() => {
    spyOn(navigator.clipboard, 'writeText').and.resolveTo();
    fixture.detectChanges();

    getButton().click();
    fixture.destroy();
    flush();

    expect(announceSpy).not.toHaveBeenCalled();
    expect(getPopover()).toBeNull();
  }));

  it('should stop the close timer when destroyed', fakeAsync(() => {
    spyOn(navigator.clipboard, 'writeText').and.resolveTo();
    fixture.detectChanges();

    clickButton();
    fixture.destroy();

    expect(() => tick(6000)).not.toThrow();
  }));

  it('should keep a failure open when an earlier copy in the same burst succeeded', fakeAsync(() => {
    const writeTextSpy = spyOn(navigator.clipboard, 'writeText').and.callFake(
      () =>
        writeTextSpy.calls.count() === 1
          ? Promise.resolve()
          : Promise.reject(new DOMException('Denied', 'NotAllowedError')),
    );
    fixture.detectChanges();

    getButton().click();
    getButton().click();
    detectChangesFakeAsync();
    tick(6000);
    detectChangesFakeAsync();

    expect(getPopover()).toHaveCssClass('sky-popover-danger');
    expect(getPopoverText()).toEqual([
      'Copy to clipboard failed.',
      'Try copying the text manually.',
    ]);

    flush();
  }));

  it('should keep a failure open when it arrives just before an earlier success would close', fakeAsync(() => {
    const writeTextSpy = spyOn(navigator.clipboard, 'writeText').and.callFake(
      () =>
        writeTextSpy.calls.count() === 1
          ? Promise.resolve()
          : new Promise((_, reject) =>
              setTimeout(
                () => reject(new DOMException('Denied', 'NotAllowedError')),
                5990,
              ),
            ),
    );
    fixture.detectChanges();

    getButton().click();
    getButton().click();
    // The success shows and starts its timer.
    detectChangesFakeAsync();
    // The failure arrives, and the success timer comes due before the
    // next render.
    tick(6000);
    detectChangesFakeAsync();

    expect(getPopover()).toHaveCssClass('sky-popover-danger');

    flush();
  }));

  describe('a11y', () => {
    it('should be accessible with the default button style', async () => {
      fixture.componentInstance.buttonStyle.set('default');
      fixture.detectChanges();
      await fixture.whenStable();

      await expectAsync(fixture.nativeElement).toBeAccessible();
    });

    it('should be accessible while a failure message is showing', async () => {
      spyOn(navigator.clipboard, 'writeText').and.rejectWith(
        new DOMException('Denied', 'NotAllowedError'),
      );
      fixture.autoDetectChanges();
      await fixture.whenStable();

      getButton().click();
      await fixture.whenStable();
      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(getPopoverText()).toEqual([
        'Copy to clipboard failed.',
        'Try copying the text manually.',
      ]);
      await expectAsync(document.body).toBeAccessible({
        rules: { region: { enabled: false } },
      });
    });

    it('should be accessible before text is copied', async () => {
      fixture.detectChanges();
      await fixture.whenStable();

      await expectAsync(fixture.nativeElement).toBeAccessible();
    });

    it('should be accessible while a message is showing', async () => {
      spyOn(navigator.clipboard, 'writeText').and.resolveTo();
      fixture.autoDetectChanges();
      await fixture.whenStable();

      getButton().click();
      await fixture.whenStable();
      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(getPopover()).toExist();
      // The popover renders outside the fixture, so check the whole page.
      // The page-level landmark rule doesn't apply to an isolated test page.
      await expectAsync(document.body).toBeAccessible({
        rules: { region: { enabled: false } },
      });
    });

    it('should be accessible after a message closes', async () => {
      spyOn(navigator.clipboard, 'writeText').and.resolveTo();
      fixture.autoDetectChanges();
      await fixture.whenStable();

      getButton().click();
      await fixture.whenStable();
      await new Promise((resolve) => setTimeout(resolve, 50));
      getButton().dispatchEvent(
        new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }),
      );
      await fixture.whenStable();
      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(getPopover()).toBeNull();
      // The popover renders outside the fixture, so check the whole page.
      // The page-level landmark rule doesn't apply to an isolated test page.
      await expectAsync(document.body).toBeAccessible({
        rules: { region: { enabled: false } },
      });
    });
  });
});
