import { Component, DestroyRef, inject, signal } from '@angular/core';
import { SkyButton } from '@skyux/forms';
import {
  SkyToken,
  SkyTokenSelectedEventArgs,
  SkyTokensMessage,
  SkyTokensMessageType,
  SkyTokensModule,
} from '@skyux/indicators';

import { Subject } from 'rxjs';

interface TokenItem {
  label: string;
}

/**
 * Tokens with programmatic interactions
 */
@Component({
  selector: 'app-indicators-tokens-custom-example',
  templateUrl: './example.component.html',
  imports: [SkyButton, SkyTokensModule],
})
export class IndicatorsTokensCustomExampleComponent {
  #defaultItems: TokenItem[] = [
    { label: 'Canada' },
    { label: 'Older than 55' },
    { label: 'Employed' },
    { label: 'Added before 2018' },
  ];

  protected readonly myTokens = signal<SkyToken<TokenItem>[] | undefined>(
    this.#getTokens(this.#defaultItems),
  );
  protected readonly tokensController = new Subject<SkyTokensMessage>();
  protected readonly selectedToken = signal<string | undefined>('');

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.tokensController.complete();
    });
  }

  protected resetTokens(): void {
    this.createTokens();
  }

  protected changeTokens(): void {
    this.myTokens.set(
      this.#getTokens([
        { label: 'Paid' },
        { label: 'Pending' },
        { label: 'Past due' },
      ]),
    );
  }

  protected destroyTokens(): void {
    this.myTokens.set(undefined);
  }

  protected createTokens(): void {
    this.myTokens.set(this.#getTokens(this.#defaultItems));
  }

  protected onTokenSelected(args: SkyTokenSelectedEventArgs<TokenItem>): void {
    this.selectedToken.set(args.token?.value.label);
  }

  protected onFocusIndexUnderRange(): void {
    console.log('Focus index was less than zero.');
  }

  protected onFocusIndexOverRange(): void {
    console.log('Focus index was greater than the number of tokens.');
  }

  protected focusLastToken(): void {
    this.tokensController.next({
      type: SkyTokensMessageType.FocusLastToken,
    });
  }

  #getTokens(data: TokenItem[]): SkyToken<TokenItem>[] {
    return data.map((item) => {
      return {
        value: item,
      };
    });
  }
}
