import {
  EventEmitter,
  Injectable,
  OnDestroy,
  computed,
  signal,
} from '@angular/core';

import { BehaviorSubject } from 'rxjs';

import { SkyRepeaterExpandModeType } from './repeater-expand-mode-type';
import { SkyRepeaterItemRolesType } from './repeater-item-roles.type';
import { SkyRepeaterItemComponent } from './repeater-item.component';
import { SkyRepeaterSelectionModeType } from './repeater-selection-mode-type';

let uniqueId = 0;
const DEFAULT_EXPAND_MODE: SkyRepeaterExpandModeType = 'none';
export const DEFAULT_SELECTION_MODE: SkyRepeaterSelectionModeType = 'none';

/**
 * @internal
 */
@Injectable()
export class SkyRepeaterService implements OnDestroy {
  public activeItemChange = new BehaviorSubject<
    SkyRepeaterItemComponent | undefined
  >(undefined);

  public activeItemIndexChange = new BehaviorSubject<number | undefined>(
    undefined,
  );

  public enableActiveState = false;

  // TODO: Remove 'string' as a valid type in a breaking change.
  public get expandMode(): SkyRepeaterExpandModeType {
    return this.#_expandMode;
  }
  public set expandMode(value: SkyRepeaterExpandModeType | undefined) {
    this.#_expandMode = value ?? DEFAULT_EXPAND_MODE;
  }

  public itemCollapseStateChange = new EventEmitter<SkyRepeaterItemComponent>();

  public itemSelectStateChange = new EventEmitter<SkyRepeaterItemComponent>();

  public get items(): SkyRepeaterItemComponent[] {
    return this.#items();
  }

  public set items(value: SkyRepeaterItemComponent[]) {
    this.#items.set(value);
  }

  public readonly itemRole = new BehaviorSubject<SkyRepeaterItemRolesType>({
    content: undefined,
    item: undefined,
    title: undefined,
  });

  public orderChange = new BehaviorSubject<void>(undefined);

  public repeaterGroupId = ++uniqueId;

  public readonly selectionMode = signal<SkyRepeaterSelectionModeType>(
    DEFAULT_SELECTION_MODE,
  );

  /**
   * The candidate tab stop: the selected item in single-select mode (or the
   * first enabled item when nothing is selected), otherwise the first enabled
   * item. Outside single-select mode, the item is only tab-focusable when it
   * also shows a checkbox. Computed once here so each item doesn't scan the
   * whole list.
   */
  public readonly tabbableItem = computed(
    (): SkyRepeaterItemComponent | undefined => {
      const items = this.#items();
      const firstEnabledItem = items.find((item) => !item.disabled);

      if (this.selectionMode() === 'single') {
        return (
          items.find((item) => !item.disabled && item.isSelected) ??
          firstEnabledItem
        );
      }

      return firstEnabledItem;
    },
  );

  // Items are mutated in place to avoid copying the array on every
  // registration, so every update must notify.
  readonly #items = signal<SkyRepeaterItemComponent[]>([], {
    equal: () => false,
  });

  #_expandMode = DEFAULT_EXPAND_MODE;
  public ngOnDestroy(): void {
    this.activeItemChange.complete();
    this.itemCollapseStateChange.complete();
    this.itemSelectStateChange.complete();
    this.orderChange.complete();
  }

  public activateItem(item: SkyRepeaterItemComponent): void {
    if (this.enableActiveState) {
      /* istanbul ignore else */
      if (item && !item.disabled) {
        const index = this.items.findIndex((i) => i === item);
        this.activeItemIndexChange.next(index);
        this.activeItemChange.next(item);
      }
    }
  }

  public activateItemByIndex(index: number | undefined): void {
    /* istanbul ignore else */
    if (this.enableActiveState) {
      if (index === undefined) {
        this.activeItemChange.next(undefined);
      } else {
        const activeItem = this.items[index];
        if (activeItem && !activeItem.disabled) {
          this.activeItemChange.next(activeItem);
        }
      }
    }
  }

  public registerItem(item: SkyRepeaterItemComponent): void {
    this.#items.update((items) => {
      items.push(item);
      return items;
    });
  }

  public unregisterItem(item: SkyRepeaterItemComponent): void {
    const indexOfDestroyedItem = this.items.indexOf(item);
    if (indexOfDestroyedItem > -1) {
      this.#items.update((items) => {
        items.splice(indexOfDestroyedItem, 1);
        return items;
      });
    }
  }

  public onItemCollapseStateChange(item: SkyRepeaterItemComponent): void {
    this.itemCollapseStateChange.emit(item);
  }

  public onItemSelectStateChange(item: SkyRepeaterItemComponent): void {
    this.itemSelectStateChange.emit(item);
  }

  public registerOrderChange(): void {
    this.orderChange.next();
  }

  public reorderItem(oldIndex: number, newIndex: number): void {
    this.#items.update((items) => {
      items.splice(newIndex, 0, items.splice(oldIndex, 1)[0]);
      return items;
    });
  }
}
