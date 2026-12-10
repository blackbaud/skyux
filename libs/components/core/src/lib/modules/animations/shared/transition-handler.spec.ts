import { Component, ErrorHandler, input, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { _SkyTransitionEndHandlerDirective } from './transition-handler';

@Component({
  hostDirectives: [
    {
      directive: _SkyTransitionEndHandlerDirective,
      inputs: ['transitionTrigger: trigger'],
      outputs: ['transitionEnd'],
    },
  ],
  host: {
    style: 'transition: opacity 250ms ease',
  },
  selector: 'sky-test',
  template: '<span class="sky-test-child"></span>',
})
class TestComponent {}

@Component({
  imports: [_SkyTransitionEndHandlerDirective],
  selector: 'sky-test-template',
  template: `
    <div
      skyTransitionEndHandler
      [transitionPropertyToTrack]="propertyToTrack()"
      [transitionTrigger]="trigger()"
      (transitionEnd)="onTransitionEnd()"
    ></div>
  `,
})
class TemplateTestComponent {
  public readonly propertyToTrack = input<string>('opacity');
  public readonly trigger = input<unknown>(false);
  public transitionEndEmitted = false;

  protected onTransitionEnd(): void {
    this.transitionEndEmitted = true;
  }
}

describe('SkyTransitionEndHandler', () => {
  function setupTest(options?: {
    trackProperty?: string;
    rethrowApplicationErrors?: boolean;
    skipTrackProperty?: boolean;
  }): { fixture: ComponentFixture<TestComponent>; component: TestComponent } {
    TestBed.configureTestingModule({
      imports: [TestComponent],
      ...(options?.rethrowApplicationErrors === false
        ? { rethrowApplicationErrors: false }
        : {}),
    });

    const fixture = TestBed.createComponent(TestComponent);
    const handler = fixture.debugElement.injector.get(
      _SkyTransitionEndHandlerDirective,
    );

    if (!options?.skipTrackProperty) {
      handler.setPropertyToTrack(options?.trackProperty ?? 'opacity');
    }

    fixture.componentRef.setInput('trigger', signal(false));
    fixture.detectChanges();

    return { fixture, component: fixture.componentInstance };
  }

  it('should create the directive', () => {
    const { fixture } = setupTest();

    const handler = fixture.debugElement.injector.get(
      _SkyTransitionEndHandlerDirective,
    );

    expect(handler).toBeTruthy();
  });

  describe('onTransitionEnd', () => {
    it('should throw when no CSS property has been specified', () => {
      const { fixture } = setupTest({
        skipTrackProperty: true,
        rethrowApplicationErrors: false,
      });

      const errorHandler = TestBed.inject(ErrorHandler);
      const spy = spyOn(errorHandler, 'handleError');

      fixture.nativeElement.dispatchEvent(
        new TransitionEvent('transitionend', { propertyName: 'opacity' }),
      );

      expect(spy).toHaveBeenCalledWith(
        jasmine.objectContaining({
          message: jasmine.stringContaining(
            'No CSS property specified for transition tracking',
          ),
        }),
      );
    });

    it('should include the element tag name in the error', () => {
      const { fixture } = setupTest({
        skipTrackProperty: true,
        rethrowApplicationErrors: false,
      });

      const errorHandler = TestBed.inject(ErrorHandler);
      const spy = spyOn(errorHandler, 'handleError');

      fixture.nativeElement.dispatchEvent(
        new TransitionEvent('transitionend', { propertyName: 'opacity' }),
      );

      expect(spy).toHaveBeenCalledWith(
        jasmine.objectContaining({
          message: jasmine.stringMatching(
            new RegExp(`'<${fixture.nativeElement.tagName.toLowerCase()}>'`),
          ),
        }),
      );
    });

    it('should emit transitionEnd when the tracked property transitions on the host element', () => {
      const { fixture } = setupTest({ trackProperty: 'opacity' });

      let transitionEndEmitted = false;

      const handler = fixture.debugElement.injector.get(
        _SkyTransitionEndHandlerDirective,
      );

      handler.transitionEnd.subscribe(() => {
        transitionEndEmitted = true;
      });

      const evt = new TransitionEvent('transitionend', {
        propertyName: 'opacity',
      });

      Object.defineProperty(evt, 'currentTarget', {
        value: fixture.nativeElement,
      });

      fixture.nativeElement.dispatchEvent(evt);

      expect(transitionEndEmitted).toBeTrue();
    });

    it('should not emit transitionEnd when a different property transitions', () => {
      const { fixture } = setupTest({ trackProperty: 'opacity' });

      let transitionEndEmitted = false;

      const handler = fixture.debugElement.injector.get(
        _SkyTransitionEndHandlerDirective,
      );

      handler.transitionEnd.subscribe(() => {
        transitionEndEmitted = true;
      });

      const evt = new TransitionEvent('transitionend', {
        propertyName: 'transform',
      });

      Object.defineProperty(evt, 'currentTarget', {
        value: fixture.nativeElement,
      });

      fixture.nativeElement.dispatchEvent(evt);

      expect(transitionEndEmitted).toBeFalse();
    });

    it('should ignore transitionend events that bubble from child elements', () => {
      const { fixture } = setupTest();

      let transitionEndEmitted = false;

      const handler = fixture.debugElement.injector.get(
        _SkyTransitionEndHandlerDirective,
      );

      handler.transitionEnd.subscribe(() => {
        transitionEndEmitted = true;
      });

      const child = fixture.nativeElement.querySelector('.sky-test-child');

      const evt = new TransitionEvent('transitionend', {
        bubbles: true,
        propertyName: 'opacity',
      });

      child.dispatchEvent(evt);

      expect(transitionEndEmitted).toBeFalse();
    });
  });

  describe('when CSS transitions are disabled', () => {
    it('should not emit transitionEnd on initial render', () => {
      const { fixture } = setupTest();

      let transitionEndEmitted = false;

      const handler = fixture.debugElement.injector.get(
        _SkyTransitionEndHandlerDirective,
      );

      handler.transitionEnd.subscribe(() => {
        transitionEndEmitted = true;
      });

      fixture.nativeElement.style.transitionProperty = 'none';
      fixture.detectChanges();

      expect(transitionEndEmitted).toBeFalse();
    });

    it('should not read computed styles until the trigger changes', () => {
      // Reading computed styles forces a style recalculation, which is
      // expensive when many elements render at once (e.g. long repeaters).
      const getComputedStyleSpy = spyOn(
        window,
        'getComputedStyle',
      ).and.callThrough();

      const { fixture } = setupTest();

      expect(getComputedStyleSpy).not.toHaveBeenCalledWith(
        fixture.nativeElement,
      );

      fixture.componentRef.setInput('trigger', signal(true));
      fixture.detectChanges();

      expect(getComputedStyleSpy).toHaveBeenCalledWith(fixture.nativeElement);
    });

    it('should emit via microtask when transition-property is none', async () => {
      const { fixture } = setupTest();

      let transitionEndEmitted = false;

      const handler = fixture.debugElement.injector.get(
        _SkyTransitionEndHandlerDirective,
      );

      handler.transitionEnd.subscribe(() => {
        transitionEndEmitted = true;
      });

      fixture.nativeElement.style.transitionProperty = 'none';

      fixture.componentRef.setInput('trigger', signal(true));
      fixture.detectChanges();

      expect(transitionEndEmitted).toBeFalse();

      await fixture.whenStable();

      expect(transitionEndEmitted).toBeTrue();
    });

    it('should emit via microtask when transition-duration is 0s', async () => {
      const { fixture } = setupTest();

      let transitionEndEmitted = false;

      const handler = fixture.debugElement.injector.get(
        _SkyTransitionEndHandlerDirective,
      );
      handler.transitionEnd.subscribe(() => {
        transitionEndEmitted = true;
      });

      fixture.nativeElement.style.transitionProperty = 'opacity';
      fixture.nativeElement.style.transitionDuration = '0s';

      fixture.componentRef.setInput('trigger', signal(true));
      fixture.detectChanges();

      expect(transitionEndEmitted).toBeFalse();

      await fixture.whenStable();

      expect(transitionEndEmitted).toBeTrue();
    });

    it('should not emit via microtask when a CSS transition is active', async () => {
      const { fixture } = setupTest();

      let transitionEndEmitted = false;

      const handler = fixture.debugElement.injector.get(
        _SkyTransitionEndHandlerDirective,
      );

      handler.transitionEnd.subscribe(() => {
        transitionEndEmitted = true;
      });

      fixture.nativeElement.style.transitionProperty = 'opacity';
      fixture.nativeElement.style.transitionDuration = '250ms';

      fixture.componentRef.setInput('trigger', signal(true));
      fixture.detectChanges();

      await fixture.whenStable();

      expect(transitionEndEmitted).toBeFalse();
    });

    it('should emit via microtask when no property is tracked and all durations are 0s', async () => {
      const { fixture } = setupTest({ skipTrackProperty: true });

      let transitionEndEmitted = false;

      const handler = fixture.debugElement.injector.get(
        _SkyTransitionEndHandlerDirective,
      );

      handler.transitionEnd.subscribe(() => {
        transitionEndEmitted = true;
      });

      fixture.nativeElement.style.transitionProperty = 'opacity';
      fixture.nativeElement.style.transitionDuration = '0s';

      fixture.componentRef.setInput('trigger', signal(true));
      fixture.detectChanges();

      expect(transitionEndEmitted).toBeFalse();

      await fixture.whenStable();

      expect(transitionEndEmitted).toBeTrue();
    });

    it('should emit via microtask when the tracked property is not in the transition-property list', async () => {
      const { fixture } = setupTest({ trackProperty: 'visibility' });

      let transitionEndEmitted = false;

      const handler = fixture.debugElement.injector.get(
        _SkyTransitionEndHandlerDirective,
      );

      handler.transitionEnd.subscribe(() => {
        transitionEndEmitted = true;
      });

      fixture.nativeElement.style.transitionProperty = 'opacity';
      fixture.nativeElement.style.transitionDuration = '250ms';

      fixture.componentRef.setInput('trigger', signal(true));
      fixture.detectChanges();

      expect(transitionEndEmitted).toBeFalse();

      await fixture.whenStable();

      expect(transitionEndEmitted).toBeTrue();
    });

    it('should not emit via microtask when transition-property is "all" with an active duration', async () => {
      const { fixture } = setupTest({ trackProperty: 'visibility' });

      let transitionEndEmitted = false;

      const handler = fixture.debugElement.injector.get(
        _SkyTransitionEndHandlerDirective,
      );

      handler.transitionEnd.subscribe(() => {
        transitionEndEmitted = true;
      });

      fixture.nativeElement.style.transitionProperty = 'all';
      fixture.nativeElement.style.transitionDuration = '250ms';

      fixture.componentRef.setInput('trigger', signal(true));
      fixture.detectChanges();

      await fixture.whenStable();

      expect(transitionEndEmitted).toBeFalse();
    });
  });

  describe('transitionPropertyToTrack input', () => {
    function setupTemplateTest(): ComponentFixture<TemplateTestComponent> {
      TestBed.configureTestingModule({
        imports: [TemplateTestComponent],
      });

      const fixture = TestBed.createComponent(TemplateTestComponent);
      fixture.componentRef.setInput('propertyToTrack', 'opacity');
      fixture.detectChanges();

      return fixture;
    }

    function getDirectiveHost(
      fixture: ComponentFixture<TemplateTestComponent>,
    ): HTMLElement {
      return fixture.nativeElement.querySelector('[skyTransitionEndHandler]');
    }

    it('should emit transitionEnd when the tracked property transitions', () => {
      const fixture = setupTemplateTest();
      const host = getDirectiveHost(fixture);

      host.dispatchEvent(
        new TransitionEvent('transitionend', { propertyName: 'opacity' }),
      );

      expect(fixture.componentInstance.transitionEndEmitted).toBeTrue();
    });

    it('should not emit transitionEnd when a different property transitions', () => {
      const fixture = setupTemplateTest();
      const host = getDirectiveHost(fixture);

      host.dispatchEvent(
        new TransitionEvent('transitionend', { propertyName: 'transform' }),
      );

      expect(fixture.componentInstance.transitionEndEmitted).toBeFalse();
    });

    it('should take precedence over setPropertyToTrack()', () => {
      const fixture = setupTemplateTest();
      const host = getDirectiveHost(fixture);

      const handler = fixture.debugElement.children[0].injector.get(
        _SkyTransitionEndHandlerDirective,
      );

      // Set a different property programmatically.
      handler.setPropertyToTrack('transform');

      // Dispatch a transitionend for the input value ('opacity').
      host.dispatchEvent(
        new TransitionEvent('transitionend', { propertyName: 'opacity' }),
      );

      expect(fixture.componentInstance.transitionEndEmitted).toBeTrue();

      // Reset and verify the programmatic value is ignored.
      fixture.componentInstance.transitionEndEmitted = false;

      host.dispatchEvent(
        new TransitionEvent('transitionend', { propertyName: 'transform' }),
      );

      expect(fixture.componentInstance.transitionEndEmitted).toBeFalse();
    });
  });
});
