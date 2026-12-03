import { ModalDemoData } from './data';

export class ModalDemoContext {
  public readonly data: ModalDemoData;

  constructor(data: ModalDemoData) {
    this.data = data;
  }
}
