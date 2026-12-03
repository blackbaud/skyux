import {
  Directive,
  ElementRef,
  Injector,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Renderer2,
  forwardRef,
  inject,
} from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  NgControl,
  ValidationErrors,
  Validator,
} from '@angular/forms';
import { SkyRequiredStateDirective } from '@skyux/forms';
import { SkyLibResourcesService } from '@skyux/i18n';

import { Subject, Subscription, distinctUntilChanged, takeUntil } from 'rxjs';

import { SkyColorpickerInputService } from './colorpicker-input.service';
import { SkyColorpickerComponent } from './colorpicker.component';
import { SkyColorpickerService } from './colorpicker.service';
import { SkyColorpickerOutput } from './types/colorpicker-output';

const SKY_COLORPICKER_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => SkyColorpickerInputDirective),
  multi: true,
};

const SKY_COLORPICKER_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => SkyColorpickerInputDirective),
  multi: true,
};

const SKY_COLORPICKER_DEFAULT_COLOR = '#FFFFFF';

/**
 * Creates the colorpicker element and dropdown.
 */
@Directive({
  selector: '[skyColorpickerInput]',
  providers: [SKY_COLORPICKER_VALUE_ACCESSOR, SKY_COLORPICKER_VALIDATOR],
  hostDirectives: [
    {
      directive: SkyRequiredStateDirective,
      inputs: ['required'],
    },
  ],
  host: {
    class: 'sky-colorpicker-input',
    readonly: 'true',
    '(input)': 'changeInput()',
    '(change)': 'onChange()',
  },
})
export class SkyColorpickerInputDirective
  implements OnInit, OnChanges, ControlValueAccessor, Validator, OnDestroy
{
  /**
   * Creates the colorpicker element and dropdown. Place this attribute on an `input` element
   * or `button` element, wrap the element in a `sky-colorpicker` component, and set the attribute
   * to the instance of the `sky-colorpicker` component.
   * @required
   */
  @Input()
  public skyColorpickerInput!: SkyColorpickerComponent;

  /**
   * The color that the reset button applies. When the form control has no value,
   * the colorpicker sets the form control to this color. If you do not set this property,
   * the reset button returns the colorpicker to the first color that your app sets on
   * the form control, or clears the colorpicker if your app has not set a color.
   */
  @Input()
  public set initialColor(value: string | undefined) {
    this.#initialColorInput = value;

    /* istanbul ignore else */
    if (!this.#_initialColor && !this.#modelValue) {
      this.writeValue(value);
    }

    this.#_initialColor = value;
  }

  public get initialColor(): string {
    return this.#_initialColor || SKY_COLORPICKER_DEFAULT_COLOR;
  }

  /**
   * The ID should only be settable when `labelText` is undefined.
   * When `labelText` is set, the ID is defined by `SkyColorpickerComponent`.
   * @internal
   */
  @Input()
  public set id(value: string | undefined) {
    if (!this.#labelText && value) {
      this.#setInputId(value);
    }
  }

  /**
   * This property is deprecated and does not affect the colorpicker.
   * We recommend against using it.
   * @deprecated
   * @default "rgba"
   */
  @Input()
  public returnFormat = 'rgba';

  /**
   * The format for the color when the colorpicker uses a native input
   * element such as a standard text input or a button. This property accepts `rgba`, `hex`,
   * or `hsla`, but we do not recommend using it because users never see or use its value.
   * Instead, if you need to access this format value, see the demo for an example.
   * @default "rgba"
   */
  @Input()
  public outputFormat = 'rgba';

  /**
   * The array of colors to load as preset choices. The colorpicker displays the
   * colors in a series of 12 boxes for users to select.
   */
  @Input()
  public presetColors = ['#333', '#888', '#EFEFEF', '#FFF'];

  /**
   * The type of transparency in the transparency slider.
   *@default "hex6"
   */
  @Input()
  public alphaChannel = 'hex6';

  /**
   * Whether to display a transparency slider for users to select transparency
   * levels.
   */
  @Input()
  public allowTransparency = true;

  #modelValue: SkyColorpickerOutput | undefined;
  readonly #elementRef = inject(ElementRef);
  readonly #renderer = inject(Renderer2);
  readonly #svc = inject(SkyColorpickerService);
  readonly #resourcesSvc = inject(SkyLibResourcesService);
  readonly #injector = inject(Injector);
  #inputIdSubscription: Subscription | undefined;
  #labelText: string | undefined;

  #_disabled: boolean | undefined;
  #_initialColor: string | undefined;
  #initialColorInput: string | undefined;

  readonly #colorpickerInputSvc = inject(SkyColorpickerInputService);
  readonly #ngUnsubscribe = new Subject<void>();

  public changeInput(): void {
    const value = this.#elementRef.nativeElement.value;
    this.skyColorpickerInput.updatePickerValues(value);
    this.skyColorpickerInput.backgroundColorForDisplay = value;
  }

  public onChange(): void {
    const newValue = this.#elementRef.nativeElement.value;
    const formattedValue = this.#formatter(newValue);
    this.#modelValue = formattedValue;
    this.#writeModelValue(formattedValue);
  }

  public ngOnInit(): void {
    const element = this.#elementRef.nativeElement;

    this.#renderer.addClass(element, 'sky-form-control');
    this.skyColorpickerInput.initialColor = this.#_initialColor;
    this.skyColorpickerInput.returnFormat = this.returnFormat;

    this.skyColorpickerInput.selectedColorChanged
      .pipe(takeUntil(this.#ngUnsubscribe))
      .subscribe((newColor: SkyColorpickerOutput) => {
        /* istanbul ignore else */
        if (newColor) {
          this.#modelValue = this.#formatter(newColor);

          // Write the new value to the reactive form control, which will
          // update the template model. This must not capture `newColor` as
          // the initial/reset color, since it is a color the user applied.
          this.#applyValue(newColor, false);
        }
      });

    this.#colorpickerInputSvc.clearValue
      .pipe(takeUntil(this.#ngUnsubscribe))
      .subscribe(() => {
        this.#clearValue();
      });

    this.#colorpickerInputSvc.labelText
      .pipe(takeUntil(this.#ngUnsubscribe))
      .subscribe((labelText) => {
        this.#labelText = labelText;
        this.#inputIdSubscription?.unsubscribe();

        if (labelText) {
          this.#inputIdSubscription = this.#colorpickerInputSvc.inputId
            .pipe(takeUntil(this.#ngUnsubscribe))
            .subscribe((inputId) => {
              this.#setInputId(inputId);
            });
        }
      });

    this.#colorpickerInputSvc.ariaError
      .pipe(
        distinctUntilChanged((a, b) => {
          return a.hasError === b.hasError && a.errorId === b.errorId;
        }),
        takeUntil(this.#ngUnsubscribe),
      )
      .subscribe((errorState) => {
        if (errorState.hasError) {
          this.#renderer.setAttribute(element, 'aria-invalid', 'true');
          this.#renderer.setAttribute(
            element,
            'aria-errormessage',
            errorState.errorId,
          );
        } else {
          this.#renderer.removeAttribute(element, 'aria-invalid');
          this.#renderer.removeAttribute(element, 'aria-errormessage');
        }
      });

    this.skyColorpickerInput.updatePickerValues(this.initialColor);

    /* Sanity check */
    /* istanbul ignore else */
    if (!this.#_disabled) {
      this.skyColorpickerInput.backgroundColorForDisplay = this.initialColor;
    }

    /// Set aria-label as default, if not set
    if (!element.getAttribute('aria-label')) {
      this.#renderer.setAttribute(
        element,
        'aria-label',
        this.#getString('skyux_colorpicker_input_default_label'),
      );
    }

    const typeAttr = element.getAttribute('type');
    if (typeAttr && typeAttr === 'hidden') {
      this.skyColorpickerInput.isVisible = false;
    } else {
      this.skyColorpickerInput.isVisible = true;
    }
  }

  public ngOnDestroy(): void {
    this.#ngUnsubscribe.next();
    this.#ngUnsubscribe.complete();
  }

  public setColorPickerDefaults(): void {
    this.skyColorpickerInput.setDialog(
      this.#_initialColor,
      this.outputFormat,
      this.presetColors,
      this.alphaChannel,
      this.allowTransparency,
    );
  }

  public ngOnChanges(): void {
    this.skyColorpickerInput.returnFormat = this.returnFormat;
    this.setColorPickerDefaults();
  }

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  public registerOnChange(): void {}

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  public registerOnTouched(): void {}

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  public registerOnValidatorChange(): void {}

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public writeValue(value: any): void {
    if (!value) {
      if (this.#modelValue) {
        this.#clearInputDisplay();
      }

      // An empty form control takes the app's initial color so that its value
      // matches the color the colorpicker displays. A color captured from the
      // form control is only a reset target, so clearing the control still
      // clears the colorpicker.
      if (this.#initialColorInput) {
        this.#applyValue(this.#initialColorInput, false);
      }

      return;
    }

    this.#applyValue(value, true);
  }

  public validate(): ValidationErrors | null {
    return null;
  }

  /**
   * Implemented as part of ControlValueAccessor.
   */
  public setDisabledState(isDisabled: boolean): void {
    this.#_disabled = isDisabled;
    this.skyColorpickerInput.disabled = isDisabled;
    if (this.#_disabled) {
      this.skyColorpickerInput.backgroundColorForDisplay = '#fff';
    } else if (this.#modelValue) {
      this.skyColorpickerInput.backgroundColorForDisplay = this.#modelValue.hex;
    }
  }

  #writeModelValue(model: SkyColorpickerOutput): void {
    const setElementValue = model.rgbaText;
    const element = this.#elementRef.nativeElement;

    let output: string;
    switch (this.outputFormat) {
      case 'hsla':
        output = model.hslaText;
        break;
      case 'cmyk':
        output = model.cmykText;
        break;
      case 'hex':
        output = model.hex;
        break;
      default:
        output = model.rgbaText;
        break;
    }

    this.skyColorpickerInput.updatePickerValues(output);
    this.skyColorpickerInput.backgroundColorForDisplay = output;

    this.#renderer.setStyle(element, 'background-color', setElementValue);
    this.#renderer.setProperty(element, 'value', output);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  #applyValue(value: any, captureInitial: boolean): void {
    if (
      this.skyColorpickerInput &&
      value &&
      value !== this.skyColorpickerInput.lastAppliedColor
    ) {
      const formattedValue = this.#formatter(value);

      this.#modelValue = formattedValue;
      this.#writeModelValue(formattedValue);

      if (captureInitial && !this.#_initialColor) {
        this.#_initialColor = value;
        this.skyColorpickerInput.initialColor = value;
      }
      this.skyColorpickerInput.lastAppliedColor = value;

      const control = this.#injector.get<NgControl>(NgControl, undefined, {
        optional: true,
      })?.control;

      if (control) {
        control.setValue(this.#modelValue, { emitEvent: false });
      }
    }
  }

  // Resets the input to its originally-empty state, without falling back to
  // the `initialColor` getter's white default.
  #clearValue(): void {
    this.#clearInputDisplay();

    const control = this.#injector.get<NgControl>(NgControl, undefined, {
      optional: true,
    })?.control;

    control?.setValue(undefined, { emitEvent: false });
  }

  #clearInputDisplay(): void {
    this.#modelValue = undefined;

    if (this.skyColorpickerInput) {
      this.skyColorpickerInput.lastAppliedColor = undefined;
      // Return the picker itself to the state it has before any color is
      // selected so that it neither displays nor reapplies the cleared color.
      this.skyColorpickerInput.updatePickerValues(
        SKY_COLORPICKER_DEFAULT_COLOR,
      );
      this.skyColorpickerInput.backgroundColorForDisplay = undefined;
    }

    const element = this.#elementRef.nativeElement;
    this.#renderer.removeStyle(element, 'background-color');
    this.#renderer.setProperty(element, 'value', '');
  }

  #formatter(
    color: string | SkyColorpickerOutput | undefined,
  ): SkyColorpickerOutput {
    if (color && typeof color !== 'string') {
      return color;
    }

    // Match the colorpicker, which also accepts a six-digit hex color when
    // the alpha channel is hex8.
    const hsva =
      this.#svc.stringToHsva(color as string, this.alphaChannel === 'hex8') ??
      this.#svc.stringToHsva(color as string, false);

    // TODO: This code assumed non-null pre-strict mode. Reevaluate in the future?
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    const formatColor = this.#svc.skyColorpickerOut(hsva!);

    return formatColor;
  }

  #getString(key: string): string {
    // TODO: Need to implement the async `getString` method in a breaking change.
    return this.#resourcesSvc.getStringForLocale({ locale: 'en-US' }, key);
  }

  #setInputId(id: string): void {
    this.#renderer.setAttribute(this.#elementRef.nativeElement, 'id', id);
  }
}
