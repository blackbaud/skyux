import { NgModule } from '@angular/core';

import { SkyDatetimeResourcesModule } from '../shared/sky-datetime-resources.module';

import { SkyDatePipe } from './date.pipe';
import { SkyFuzzyDatePipe } from './fuzzy-date.pipe';
import { SkyRelativeDatePipe } from './relative-date.pipe';

@NgModule({
  imports: [
    SkyDatetimeResourcesModule,
    SkyDatePipe,
    SkyFuzzyDatePipe,
    SkyRelativeDatePipe,
  ],
  providers: [SkyDatePipe, SkyFuzzyDatePipe],
  exports: [SkyDatePipe, SkyFuzzyDatePipe, SkyRelativeDatePipe],
})
export class SkyDatePipeModule {}
