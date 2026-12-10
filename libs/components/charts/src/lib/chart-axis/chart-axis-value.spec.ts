import { Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expect } from '@skyux-sdk/testing';

import { SkyChartAxisValue } from './chart-axis-value';

@Component({
  imports: [SkyChartAxisValue],
  template: `
    <sky-chart-axis-value
      labelText="Value"
      [digits]="digits"
      [max]="max"
      [min]="min"
    />
  `,
})
class TestComponent {
  @ViewChild(SkyChartAxisValue)
  public axis!: SkyChartAxisValue;

  public digits: unknown;
  public max: unknown;
  public min: unknown;
}

describe('Chart value axis component', () => {
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestComponent],
    });

    fixture = TestBed.createComponent(TestComponent);
  });

  it('should coerce a string digits attribute to a number', () => {
    fixture.componentInstance.digits = '0';
    fixture.detectChanges();

    expect(fixture.componentInstance.axis.digits()).toBe(0);
  });

  it('should ignore an invalid digits value', () => {
    fixture.componentInstance.digits = 'not-a-number';
    fixture.detectChanges();

    expect(fixture.componentInstance.axis.digits()).toBeUndefined();
  });

  it('should coerce string min and max attributes to numbers', () => {
    fixture.componentInstance.min = '-10';
    fixture.componentInstance.max = '100';
    fixture.detectChanges();

    expect(fixture.componentInstance.axis.min()).toBe(-10);
    expect(fixture.componentInstance.axis.max()).toBe(100);
  });

  it('should ignore invalid min and max values', () => {
    fixture.componentInstance.min = 'not-a-number';
    fixture.componentInstance.max = 'not-a-number';
    fixture.detectChanges();

    expect(fixture.componentInstance.axis.min()).toBeUndefined();
    expect(fixture.componentInstance.axis.max()).toBeUndefined();
  });
});
