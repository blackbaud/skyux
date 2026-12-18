import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expect, expectAsync } from '@skyux-sdk/testing';
import { SkyLibResourcesService } from '@skyux/i18n';

import { forkJoin } from 'rxjs';
import { take } from 'rxjs/operators';

import { SkyErrorFixturesModule } from './fixtures/error-fixtures.module';
import { ErrorTestComponent } from './fixtures/error.component.fixture';

describe('Error component', () => {
  let component: ErrorTestComponent;
  let el: any;
  let fixture: ComponentFixture<ErrorTestComponent>;
  let resourcesService: SkyLibResourcesService;
  const resourceStrings: any = {};

  beforeEach(() => {
    fixture = TestBed.configureTestingModule({
      imports: [SkyErrorFixturesModule],
    }).createComponent(ErrorTestComponent);

    el = fixture.nativeElement;
    fixture.detectChanges();
    component = fixture.componentInstance;

    resourcesService = TestBed.inject(SkyLibResourcesService);
    forkJoin([
      resourcesService.getString('skyux_errors_broken_description'),
      resourcesService.getString('skyux_errors_broken_title'),
      resourcesService.getString('skyux_errors_construction_description'),
      resourcesService.getString('skyux_errors_construction_title'),
      resourcesService.getString('skyux_errors_not_found_description'),
      resourcesService.getString('skyux_errors_not_found_title'),
      resourcesService.getString('skyux_errors_security_description'),
      resourcesService.getString('skyux_errors_security_title'),
    ])
      .pipe(take(1))
      .subscribe((resources: string[]) => {
        resourceStrings.brokenDescription = resources[0];
        resourceStrings.brokenTitle = resources[1];
        resourceStrings.constructionDescription = resources[2];
        resourceStrings.constructionTitle = resources[3];
        resourceStrings.notFoundDescription = resources[4];
        resourceStrings.notFoundTitle = resources[5];
        resourceStrings.securityDescription = resources[6];
        resourceStrings.securityTitle = resources[7];
      });
  });

  function getImageContainer(selector: string): HTMLElement {
    return el.querySelector(`${selector} .sky-error-image-container`);
  }

  function getBrokenImage(selector: string): HTMLElement {
    return el.querySelector(`${selector} .sky-error-broken-image`);
  }

  function getNotFoundImage(selector: string): HTMLElement {
    return el.querySelector(`${selector} .sky-error-notfound-image`);
  }

  function getConstructionImage(selector: string): HTMLElement {
    return el.querySelector(`${selector} .sky-error-construction-image`);
  }

  function getSecurityImage(selector: string): HTMLElement {
    return el.querySelector(`${selector} .sky-error-security-image`);
  }

  function getErrorTitle(selector: string): HTMLElement {
    return el.querySelector(`${selector} .sky-error-title`);
  }

  function getErrorDescription(selector: string): HTMLElement {
    return el.querySelector(`${selector} .sky-error-description`);
  }

  function getErrorActionButton(selector: string): HTMLElement {
    return el.querySelector(`${selector} .sky-error-action button`);
  }

  it('should display correct image, title, description, and action text when errorType is broken', () => {
    fixture.componentRef.setInput('errorType', 'broken');
    fixture.detectChanges();

    expect(getBrokenImage('#test-error')).toExist();
    expect(getNotFoundImage('#test-error')).not.toExist();
    expect(getConstructionImage('#test-error')).not.toExist();
    expect(getSecurityImage('#test-error')).not.toExist();

    expect(getErrorTitle('#test-error')).toHaveText(
      resourceStrings.brokenTitle,
    );
    expect(getErrorDescription('#test-error')).toHaveText(
      resourceStrings.brokenDescription,
    );
    expect(getErrorActionButton('#test-error')).toHaveText(
      component.buttonText,
    );
  });

  it('should not not display image when "showImage" is false and errorType is broken', () => {
    fixture.componentRef.setInput('errorType', 'broken');
    fixture.componentRef.setInput('showImage', false);
    fixture.detectChanges();

    expect(getImageContainer('#test-error')).not.toExist();
    expect(getBrokenImage('#test-error')).not.toExist();
    expect(getNotFoundImage('#test-error')).not.toExist();
    expect(getConstructionImage('#test-error')).not.toExist();
    expect(getSecurityImage('#test-error')).not.toExist();

    expect(getErrorTitle('#test-error')).toHaveText(
      resourceStrings.brokenTitle,
    );
    expect(getErrorDescription('#test-error')).toHaveText(
      resourceStrings.brokenDescription,
    );
    expect(getErrorActionButton('#test-error')).toHaveText(
      component.buttonText,
    );
  });

  it('should only add top padding when the image is shown', () => {
    const errorEl = el.querySelector('#test-error .sky-error');

    fixture.componentRef.setInput('errorType', 'broken');
    fixture.detectChanges();

    expect(getComputedStyle(errorEl).paddingTop).toBe('0px');
    expect(
      getComputedStyle(getImageContainer('#test-error')).paddingTop,
    ).not.toBe('0px');

    fixture.componentRef.setInput('showImage', false);
    fixture.detectChanges();

    expect(getComputedStyle(errorEl).paddingTop).toBe('0px');
  });

  it('should display correct image, title, and action text for notfound errorType', () => {
    fixture.componentRef.setInput('errorType', 'notfound');
    fixture.detectChanges();

    expect(getBrokenImage('#test-error')).not.toExist();
    expect(getNotFoundImage('#test-error')).toExist();
    expect(getConstructionImage('#test-error')).not.toExist();
    expect(getSecurityImage('#test-error')).not.toExist();

    expect(getErrorTitle('#test-error')).toHaveText(
      resourceStrings.notFoundTitle,
    );
    expect(getErrorDescription('#test-error')).toHaveText(
      resourceStrings.notFoundDescription,
    );
    expect(getErrorActionButton('#test-error')).toHaveText(
      component.buttonText,
    );
  });

  it('should display correct image, title, and action text for construction errorType', () => {
    fixture.componentRef.setInput('errorType', 'construction');
    fixture.detectChanges();

    expect(getBrokenImage('#test-error')).not.toExist();
    expect(getNotFoundImage('#test-error')).not.toExist();
    expect(getConstructionImage('#test-error')).toExist();

    expect(getErrorTitle('#test-error')).toHaveText(
      resourceStrings.constructionTitle,
    );
    expect(getErrorDescription('#test-error')).toHaveText(
      resourceStrings.constructionDescription,
    );
    expect(getErrorActionButton('#test-error')).toHaveText(
      component.buttonText,
    );
  });

  it('should display correct image, title, description, and action text for security errorType', () => {
    fixture.componentRef.setInput('errorType', 'security');
    fixture.detectChanges();

    expect(getBrokenImage('#test-error')).not.toExist();
    expect(getNotFoundImage('#test-error')).not.toExist();
    expect(getConstructionImage('#test-error')).not.toExist();
    expect(getSecurityImage('#test-error')).toExist();

    expect(getErrorTitle('#test-error')).toHaveText(
      resourceStrings.securityTitle,
    );
    expect(getErrorDescription('#test-error')).toHaveText(
      resourceStrings.securityDescription,
    );
    expect(getErrorActionButton('#test-error')).toHaveText(
      component.buttonText,
    );
  });

  it('should display correct image, title, description, and action text for custom errorType', () => {
    fixture.detectChanges();

    expect(getBrokenImage('#test-error-custom')).not.toExist();
    expect(getNotFoundImage('#test-error-custom')).not.toExist();
    expect(getConstructionImage('#test-error-custom')).not.toExist();
    expect(getSecurityImage('#test-error-custom')).not.toExist();

    expect(getImageContainer('#test-error-custom')).toHaveText(
      component.customImage,
    );
    expect(getErrorTitle('#test-error-custom')).toHaveText(
      component.customTitle,
    );
    expect(getErrorDescription('#test-error-custom')).toHaveText(
      component.customDescription,
    );
    expect(getErrorActionButton('#test-error-custom')).toHaveText(
      component.buttonText,
    );
  });

  it('should not add extraneous whitespace around description', () => {
    fixture.componentRef.setInput('errorType', 'broken');
    fixture.detectChanges();

    expect(getErrorDescription('#test-error').innerText).toBe(
      resourceStrings.brokenDescription,
    );
  });

  it('should replace title and description', () => {
    fixture.componentRef.setInput('errorType', 'broken');
    fixture.componentRef.setInput('replaceDefaultDescription', true);
    fixture.componentRef.setInput('replaceDefaultTitle', true);
    fixture.detectChanges();

    expect(getBrokenImage('#test-error-custom-replace-default')).toExist();
    expect(
      getNotFoundImage('#test-error-custom-replace-default'),
    ).not.toExist();
    expect(
      getConstructionImage('#test-error-custom-replace-default'),
    ).not.toExist();
    expect(
      getSecurityImage('#test-error-custom-replace-default'),
    ).not.toExist();

    expect(getErrorTitle('#test-error-custom-replace-default')).toHaveText(
      `${component.customTitle}`,
    );
    expect(
      getErrorDescription('#test-error-custom-replace-default'),
    ).toHaveText(`${component.customDescription}`);
  });

  it('should append onto title and description', () => {
    fixture.componentRef.setInput('errorType', 'broken');
    fixture.componentRef.setInput('replaceDefaultDescription', false);
    fixture.componentRef.setInput('replaceDefaultTitle', false);
    fixture.detectChanges();

    expect(getBrokenImage('#test-error-custom-replace-default')).toExist();
    expect(
      getNotFoundImage('#test-error-custom-replace-default'),
    ).not.toExist();
    expect(
      getConstructionImage('#test-error-custom-replace-default'),
    ).not.toExist();
    expect(
      getSecurityImage('#test-error-custom-replace-default'),
    ).not.toExist();

    expect(getErrorTitle('#test-error-custom-replace-default')).toHaveText(
      `${resourceStrings.brokenTitle} ${component.customTitle}`,
    );
    expect(
      getErrorDescription('#test-error-custom-replace-default'),
    ).toHaveText(
      `${resourceStrings.brokenDescription} ${component.customDescription}`,
    );
  });

  it('should call custom action method when action button is clicked', () => {
    spyOn(component, 'customAction');

    getErrorActionButton('#test-error').click();

    expect(component.customAction).toHaveBeenCalled();
  });

  it('should not display previous default title or description after errorType is set to undefined', () => {
    fixture.detectChanges();
    expect(getErrorTitle('#test-error')).toHaveText(
      resourceStrings.brokenTitle,
    );
    expect(getErrorDescription('#test-error')).toHaveText(
      resourceStrings.brokenDescription,
    );

    fixture.componentRef.setInput('errorType', undefined);
    fixture.detectChanges();

    expect(getBrokenImage('#test-error')).not.toExist();
    expect(getNotFoundImage('#test-error')).not.toExist();
    expect(getConstructionImage('#test-error')).not.toExist();
    expect(getSecurityImage('#test-error')).not.toExist();

    expect(getErrorTitle('#test-error')).toHaveText('');
    expect(getErrorDescription('#test-error')).toHaveText('');
    expect(getErrorActionButton('#test-error')).toHaveText(
      component.buttonText,
    );
  });

  it('should be accessible', async () => {
    await fixture.whenStable();
    await expectAsync(fixture.nativeElement).toBeAccessible();
  });
});
